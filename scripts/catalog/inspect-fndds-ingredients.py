"""Official FNDDS ingredient workbook review, only on approved catalog runner."""
import hashlib, importlib.util, json, pathlib, re, time, urllib.request
from collections import Counter
from decimal import Decimal, InvalidOperation
ROOT=pathlib.Path("catalog/.staging")
URL="https://www.ars.usda.gov/ARSUserFiles/80400530/apps/2021-2023%20FNDDS%20At%20A%20Glance%20-%20FNDDS%20Ingredients.xlsx"
spec=importlib.util.spec_from_file_location("cofid_reader",pathlib.Path(__file__).with_name("normalize-cofid.py"))
reader=importlib.util.module_from_spec(spec);spec.loader.exec_module(reader)
class OfficialOnly(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        if not newurl.startswith("https://www.ars.usda.gov/ARSUserFiles/80400530/"):
            raise ValueError("unexpected FNDDS redirect")
        return super().redirect_request(req,fp,code,msg,headers,newurl)
def number(s):
    try:
        n=Decimal(str(s))
        if n.is_finite():return float(n)
    except InvalidOperation: pass
    return None
def inspect():
    out=ROOT/"evidence/fndds-ingredients";out.mkdir(parents=True,exist_ok=True)
    receipt={"url":URL,"release":"FNDDS 2021-2023 (2024)","rights":"USDA public domain; attribution USDA Agricultural Research Service, FSRG","status":"review-only"}
    path=ROOT/"fndds-ingredients.xlsx"
    start=time.monotonic();size=0;sha=hashlib.sha256()
    with urllib.request.build_opener(OfficialOnly).open(URL,timeout=30) as response,path.open("wb") as file:
        if not response.geturl().startswith("https://www.ars.usda.gov/ARSUserFiles/80400530/"):raise ValueError("unexpected origin")
        while block:=response.read(262144):
            size+=len(block)
            if size>30_000_000 or time.monotonic()-start>90:raise ValueError("bounded workbook download exceeded")
            sha.update(block);file.write(block)
    receipt.update(bytes=size,sha256=sha.hexdigest())
    pin=pathlib.Path("catalog/recipe-source-lock.json")
    if pin.exists():
        expected=json.loads(pin.read_text())
        if any(receipt[k]!=expected[k] for k in ("url","bytes","sha256")):raise ValueError("FNDDS ingredient workbook checksum mismatch")
    sheets=reader.read_workbook(path)
    receipt["sheets"]=[{"name":name,"rows":len(rows),"sample":[{"row":n,"cells":cells} for n,cells in sorted(rows.items())[:8]]} for name,rows in sheets.items()]
    headers=["food code","main food description","seq num","ingredient code","ingredient description","ingredient weight g","retention code","moisture change"]
    candidates=[]
    for name,rows in sheets.items():
        for n,cells in sorted(rows.items())[:15]:
            fields={reader.norm(v):k for k,v in cells.items()}
            if all(h in fields for h in headers):candidates.append((name,n,fields))
    if len(candidates)==1:
        name,header,fields=candidates[0];data=[];errors=[]
        if name!="FNDDS Ingredients" or header!=2 or sheets[name][header].get(fields["ingredient weight g"])!="Ingredient weight (g)" or sheets[name][header].get(fields["moisture change"])!="Moisture change\n(%)":raise ValueError("Unexpected FNDDS ingredient unit or header")
        for n,cells in sorted(sheets[name].items()):
            if n<=header:continue
            get=lambda h:cells.get(fields[h],"").strip()
            code=get("food code")
            if not code:continue
            if not re.fullmatch(r"\d{8}",code):
                errors.append({"row":n,"code":code});continue
            data.append({"row":n,"foodCode":code,"description":get("main food description"),"sequence":get("seq num"),"ingredientCode":get("ingredient code"),"ingredientDescription":get("ingredient description"),"grams":number(get("ingredient weight g")),"rawGrams":get("ingredient weight g"),"retentionCode":get("retention code"),"moistureChange":number(get("moisture change")),"rawMoistureChange":get("moisture change")})
        receipt.update(status="normalized-pinned-review" if pin.exists() else "inspected-not-approved",sheet=name,headerRow=header,ingredientRows=len(data),foodCodes=len(set(x["foodCode"] for x in data)),unparsedRows=errors,moistureExamples=Counter(x["rawMoistureChange"] for x in data).most_common(12),retentionExamples=Counter(x["retentionCode"] for x in data).most_common(12))
        (out/"ingredient-rows.json").write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n")
    (out/"receipt.json").write_text(json.dumps(receipt,indent=2,ensure_ascii=False)+"\n")
    print(json.dumps({k:v for k,v in receipt.items() if k!="sheets"}))
    if receipt["status"] not in ("inspected-not-approved","normalized-pinned-review") or receipt["unparsedRows"]:raise ValueError("FNDDS source dictionary needs review")
if __name__=="__main__":inspect()
