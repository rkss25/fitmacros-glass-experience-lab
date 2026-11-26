"""Review-only official USDA Branded release acquisition on the approved catalog runner.
Never promotes a product, creates a runtime GTIN, or changes a source lock.
"""
import collections
import datetime
import hashlib
import io
import json
import math
import pathlib
import re
import time
import urllib.request
import zipfile

URL = "https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_branded_food_json_2026-10-29.zip"
MAX_ARCHIVE = 300_000_000
MAX_UNCOMPRESSED = 4_500_000_000
CHUNK = 262144
MAX_RECORD = 8_000_000
# Scope is specific frequently logged pantry/product families, not every SKU from a brand.
TARGETS = {
    "cheerios cereal": (r"cheerios|general mills", r"\bcheerios\b"),
    "quaker oats": (r"quaker", r"\b(oats|oatmeal)\b"),
    "barilla pasta": (r"barilla", r"\b(pasta|spaghetti|penne|fusilli|macaroni|linguine)\b"),
    "heinz ketchup": (r"heinz", r"\bketchup\b"),
    "kikkoman soy sauce": (r"kikkoman", r"\bsoy sauce\b"),
    "nutella hazelnut spread": (r"nutella|ferrero", r"\b(nutella|hazelnut spread)\b"),
    "fage yogurt": (r"fage", r"\b(yogurt|yoghurt)\b"),
    "chobani yogurt": (r"chobani", r"\b(yogurt|yoghurt)\b"),
    "oatly oat drink": (r"oatly", r"\b(oat milk|oat drink|oat beverage|oatmilk)\b"),
    "alpro plant drink": (r"alpro", r"\b(soy|soya|oat|almond|coconut)\b.*\b(milk|drink|beverage)\b"),
    "almarai milk or yogurt": (r"almarai", r"\b(milk|yogurt|yoghurt|laban)\b"),
    "lurpak butter": (r"lurpak", r"\bbutter\b"),
    "yakult cultured drink": (r"yakult", r"\b(yakult|cultured milk|probiotic)\b"),
    "indomie noodles": (r"indomie", r"\b(noodles|mie|mi goreng)\b"),
    "lucky me noodles": (r"lucky me", r"\b(noodles|pancit|mami)\b"),
    "maggi noodles": (r"maggi", r"\b(noodles|noodle)\b"),
    "mama sita sauce": (r"mama sita", r"\b(sauce|paste|mix)\b"),
    "san remo pasta": (r"san remo", r"\b(pasta|spaghetti|penne|macaroni)\b"),
    "skippy peanut butter": (r"skippy", r"\bpeanut butter\b"),
    "kraft cheese": (r"kraft", r"\b(cheese slices|cheddar cheese|american cheese)\b"),
    "del monte canned fruit": (r"del monte", r"\b(pineapple|peaches|fruit cocktail|mandarin)\b"),
    "dole canned pineapple": (r"dole", r"\bpineapple\b"),
    "bumble bee tuna": (r"bumble bee", r"\btuna\b"),
    "starkist tuna": (r"star\s*kist|starkist", r"\btuna\b"),
    "coca cola soft drink": (r"coca.cola|coca cola", r"\b(coca.cola|cola|coke)\b"),
    "pepsi soft drink": (r"pepsi", r"\bpepsi\b"),
    "red bull energy drink": (r"red bull", r"\b(energy drink|red bull)\b"),
}
PATTERNS = [(key, re.compile(a, re.I), re.compile(b, re.I)) for key, (a,b) in TARGETS.items()]

def gtin(value):
    # Source must supply the actual code as text; never repair, invent or coerce numeric UPCs.
    if not isinstance(value, str) or not re.fullmatch(r"\d{8}|\d{12,14}", value.strip(), re.ASCII):
        return None
    code = value.strip().zfill(14)
    return code if (10-sum(int(d)*(3 if i%2==0 else 1) for i,d in enumerate(code[:13]))%10)%10 == int(code[-1]) else None

def positive(v):
    return type(v) in (float, int) and math.isfinite(v) and v>0

def nonnegative(v):
    return type(v) in (float, int) and math.isfinite(v) and v>=0

def text(v):
    return v.strip() if isinstance(v,str) else ""

def stream_records(reader):
    """Stream one exact USDA JSON root without loading the multi-GB member into memory."""
    buf = reader.read(CHUNK)
    pos = 0
    decoder = json.JSONDecoder()
    def fill():
        nonlocal buf,pos
        if pos:
            buf=buf[pos:]
            pos=0
        more=reader.read(CHUNK)
        buf+=more
        if len(buf)>MAX_RECORD:
            raise ValueError("oversized or malformed JSON record")
        return bool(more)
    def whitespace():
        nonlocal pos
        while True:
            while pos<len(buf) and buf[pos].isspace():
                pos+=1
            if pos<len(buf):
                return buf[pos]
            if not fill():
                return ""
    def expect(char):
        nonlocal pos
        if whitespace()!=char:
            raise ValueError("unexpected JSON structure, expected "+char)
        pos+=1
    def read_value():
        nonlocal pos
        if not whitespace():
            raise ValueError("unexpected JSON end")
        while True:
            try:
                value,end=decoder.raw_decode(buf,pos)
                pos=end
                return value
            except json.JSONDecodeError:
                if not fill():
                    raise ValueError("truncated or invalid JSON record")
    expect("{")
    if read_value()!="BrandedFoods":
        raise ValueError("unexpected branded source root")
    expect(":")
    expect("[")
    if whitespace()!="]":
        while True:
            row=read_value()
            if not isinstance(row,dict):
                raise ValueError("non-object branded record")
            yield row
            if whitespace()=="]":
                break
            expect(",")
    expect("]")
    expect("}")
    if whitespace():
        raise ValueError("trailing JSON content")

def raw_core(row):
    """Retain exact per-100 source observations; no conversion from labelNutrients."""
    definitions={1008:("kcal",r"^energy$"),1003:("g",r"^protein$"),1004:("g",r"^total lipid \(fat\)$"),1005:("g",r"^carbohydrate,? by difference$")}
    found={str(k):[] for k in definitions}
    for x in row.get("foodNutrients",[]):
        n=x.get("nutrient") or {}
        key=n.get("id")
        if key in definitions:
            found[str(key)].append({"id":key,"name":n.get("name"),"unit":n.get("unitName"),"amount":x.get("amount"),"loq":x.get("loq"),"derivation":x.get("foodNutrientDerivation")})
    ok=True
    for key,(unit,name) in definitions.items():
        values=found[str(key)]
        ok=ok and bool(values) and all(text(v["unit"]).lower()==unit and re.search(name,text(v["name"]),re.I) and nonnegative(v["amount"]) and v["loq"] in (None,0) and v["amount"]==values[0]["amount"] for v in values)
    return found,bool(ok)

def targets(row):
    brand=" ".join(text(row.get(k)) for k in ("brandName","brandOwner","subbrandName"))
    description=text(row.get("description"))
    return [key for key,a,b in PATTERNS if a.search(brand) and b.search(description)]

def review(row, matched):
    core,core_ok=raw_core(row)
    code=gtin(row.get("gtinUpc"))
    serving=row.get("servingSize")
    unit=text(row.get("servingSizeUnit")).lower()
    reasons=[]
    if not code: reasons.append("invalid-or-missing-source-gtin")
    if not text(row.get("marketCountry")): reasons.append("missing-market")
    if not text(row.get("brandName")) and not text(row.get("brandOwner")): reasons.append("missing-brand")
    if not text(row.get("description")): reasons.append("missing-product-description")
    if not text(row.get("publicationDate")): reasons.append("missing-publication-date")
    if text(row.get("discontinuedDate")): reasons.append("discontinued-source-record")
    if not positive(serving) or unit not in ("g","gram","grams"): reasons.append("no-explicit-gram-serving")
    if not core_ok: reasons.append("missing-or-incompatible-core")
    meta={k:row.get(k) for k in ("fdcId","description","brandName","brandOwner","subbrandName","gtinUpc","marketCountry","publicationDate","modifiedDate","availableDate","discontinuedDate","servingSize","servingSizeUnit","householdServingFullText","packageWeight","brandedFoodCategory","dataSource","ingredients","foodClass","dataType")}
    return {**meta,"normalizedGtin":code,"targetFamilies":matched,"rawCore":core,"rawFoodNutrients":row.get("foodNutrients",[]),"reviewReasons":reasons}

class OfficialOnly(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # No redirect to another origin; if USDA changes location, inspect explicitly.
        if not newurl.startswith("https://fdc.nal.usda.gov/fdc-datasets/"):
            raise ValueError("unexpected USDA redirect origin")
        return super().redirect_request(req,fp,code,msg,headers,newurl)

def inspect():
    staging=pathlib.Path("catalog/.staging")
    out=staging/"evidence"/"branded-review"
    out.mkdir(parents=True,exist_ok=True)
    archive=staging/"usda-branded-2026-10-review.zip"
    receipt={"schemaVersion":1,"status":"blocked-review-only","release":"October 2026","url":URL,"rights":"USDA FoodData Central public domain / CC0","rightsUrl":"https://fdc.nal.usda.gov/api-guide/","attribution":"USDA FoodData Central","publishedFoods":0,"verifiedBarcodesPublished":0,"targetFamilies":list(TARGETS)}
    try:
        start=time.monotonic()
        h=hashlib.sha256()
        size=0
        opener=urllib.request.build_opener(OfficialOnly)
        with opener.open(URL,timeout=30) as response, archive.open("wb") as fp:
            if not response.geturl().startswith("https://fdc.nal.usda.gov/fdc-datasets/"):
                raise ValueError("unexpected source origin")
            while True:
                block=response.read(1024*1024)
                if not block: break
                size+=len(block)
                if size>MAX_ARCHIVE or time.monotonic()-start>180:
                    raise ValueError("bounded branded acquisition exceeded")
                h.update(block);fp.write(block)
        receipt.update(actualSha256=h.hexdigest(),bytes=size)
        lock_path=pathlib.Path('catalog/commercial-approved-sources.json')
        if lock_path.exists():
            pinned=json.loads(lock_path.read_text(encoding='utf8'))['datasets'][0]
            if pinned['url']!=URL or pinned['sha256']!=h.hexdigest() or pinned['bytes']!=size:
                raise ValueError('Pinned branded archive mismatch')
        candidates=[]
        all_codes=collections.Counter()
        counts=collections.Counter()
        markets=collections.Counter()
        seen=set()
        with zipfile.ZipFile(archive) as z:
            members=[m for m in z.infolist() if not m.is_dir() and m.filename.lower().endswith(".json")]
            if not members or sum(m.file_size for m in members)>MAX_UNCOMPRESSED:
                raise ValueError("missing or oversized branded JSON archive")
            receipt["members"]=[{"name":m.filename,"uncompressedBytes":m.file_size} for m in members]
            for m in members:
                with z.open(m) as raw,io.TextIOWrapper(raw,encoding="utf-8-sig") as reader:
                    for row in stream_records(reader):
                        counts["sourceRows"]+=1
                        if time.monotonic()-start>480:
                            raise ValueError("bounded branded review exceeded")
                        code=gtin(row.get("gtinUpc"))
                        if code: all_codes[code]+=1
                        else: counts["invalidOrMissingGtin"]+=1
                        markets[text(row.get("marketCountry")) or "(missing)"]+=1
                        matched=targets(row)
                        if not matched: continue
                        fid=row.get("fdcId")
                        if type(fid)!=int or fid<=0 or fid in seen:
                            raise ValueError("ambiguous targeted FDC identity")
                        seen.add(fid)
                        candidates.append(review(row,matched))
        if not counts["sourceRows"]:
            raise ValueError("empty branded source")
        for row in candidates:
            code=row["normalizedGtin"]
            row["sourceGtinRecordCount"]=all_codes.get(code,0)
            if code and all_codes[code]!=1:
                row["reviewReasons"].append("shared-gtin-review-formulation-and-market")
            row["status"]="review-required" if row["reviewReasons"] else "structural-gates-pass-semantic-review-required"
        candidates.sort(key=lambda r:r["fdcId"])
        reasons=collections.Counter(reason for row in candidates for reason in row["reviewReasons"])
        coverage=collections.Counter(key for row in candidates for key in row["targetFamilies"])
        receipt.update(status="inspected-not-approved",sourceRows=counts["sourceRows"],invalidOrMissingGtin=counts["invalidOrMissingGtin"],marketCounts=dict(markets),distinctValidSourceGtins=len(all_codes),duplicateSourceGtins=sum(n>1 for n in all_codes.values()),targetedRecords=len(candidates),structurallyEligible=sum(not r["reviewReasons"] for r in candidates),reviewReasons=dict(reasons),familyCounts={k:coverage[k] for k in TARGETS})
        (out/"branded-candidate-inventory.json").write_text(json.dumps(candidates,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf8")
    except Exception as exc:
        receipt["error"]=type(exc).__name__+": "+str(exc)[:300]
    finally:
        archive.unlink(missing_ok=True)
        (out/"branded-review-receipt.json").write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
        print(json.dumps(receipt,ensure_ascii=False))
    return receipt

if __name__=="__main__":
    inspect()
