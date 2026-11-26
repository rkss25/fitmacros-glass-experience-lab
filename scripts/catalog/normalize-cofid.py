"""CoFID 2021 source normalization for review, not publication.
Runs on the authorized acquisition runner. Uses the pinned workbook, no network.
"""
import hashlib
import json
import math
import pathlib
import re
import sqlite3
import zipfile
import posixpath
import unicodedata
import xml.etree.ElementTree as ET
from collections import Counter
from decimal import Decimal, InvalidOperation

ROOT = pathlib.Path("catalog/.staging")
SHEET_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
REL_NS = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
CODE = re.compile(r"^[0-9]{1,6}(?:-[0-9]{1,4})?$")
SHEETS = ["1.2 Factors","1.3 Proximates","1.4 Inorganics","1.5 Vitamins"]
CORE = ("calories","protein","carbohydrates","total_fat")

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def norm(s):
    return " ".join(re.findall(r"\w+",unicodedata.normalize("NFKD",s).casefold()))

def text(node):
    return "".join(x.text or "" for x in node.iter(SHEET_NS+"t"))

def read_workbook(path):
    with zipfile.ZipFile(path) as z:
        infos=z.infolist()
        if len(infos)>256 or sum(x.file_size for x in infos)>150*1024*1024 or z.testzip() is not None:
            raise ValueError("Workbook integrity or expansion gate failed")
        if len(z.namelist())!=len(set(z.namelist())):
            raise ValueError("Duplicate workbook member")
        shared=[]
        if "xl/sharedStrings.xml" in z.namelist():
            shared=[text(x) for x in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(SHEET_NS+"si")]
        rels={e.attrib["Id"]:e.attrib["Target"] for e in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
        sheets={}
        for sheet in ET.fromstring(z.read("xl/workbook.xml")).iter(SHEET_NS+"sheet"):
            name=sheet.attrib["name"]
            if name in sheets: raise ValueError("Duplicate sheet")
            target=rels[sheet.attrib[REL_NS+"id"]]
            member=posixpath.normpath(target.lstrip("/") if target.startswith("/") else posixpath.join("xl",target))
            if not member.startswith("xl/worksheets/") or member not in z.namelist():
                raise ValueError("Unexpected worksheet path")
            rows={}
            with z.open(member) as stream:
                for _,row in ET.iterparse(stream,events=("end",)):
                    if row.tag!=SHEET_NS+"row": continue
                    n=int(row.attrib["r"])
                    cells={}
                    for c in row.findall(SHEET_NS+"c"):
                        col=re.fullmatch(r"([A-Z]+)"+str(n),c.attrib.get("r",""))
                        if not col: raise ValueError("Cell row mismatch")
                        col=col.group(1)
                        v=c.find(SHEET_NS+"v")
                        raw=(v.text or "") if v is not None else ""
                        kind=c.attrib.get("t","n")
                        if kind=="s" and raw: raw=shared[int(raw)]
                        elif kind=="inlineStr": raw=text(c)
                        if c.find(SHEET_NS+"f") is not None:
                            # Do not interpret formulas or trust cached values as measurements.
                            if n>3 and name.startswith("1.") and CODE.fullmatch(cells.get("A","").strip()) and raw:
                                raise ValueError("Formula in source data "+name+" "+c.attrib["r"])
                        if raw!="": cells[col]=raw
                    if n in rows: raise ValueError("Duplicate sheet row")
                    rows[n]=cells
                    row.clear()
            sheets[name]=rows
        return sheets

def source_index(rows):
    result={}
    extras=[]
    entries=[]
    for n,cells in sorted(rows.items()):
        if n<=3: continue
        code=cells.get("A","").strip()
        if not code:
            if any(v.strip() for v in cells.values()): extras.append({"row":n,"cells":cells})
            continue
        if not CODE.fullmatch(code) or not cells.get("B","").strip():
            raise ValueError("Invalid food identifier or name at row "+str(n)+": "+repr(code))
        entries.append((code,n,cells))
    counts=Counter(code for code,_,_ in entries)
    for code,n,cells in entries:
        key=code+"@row"+str(n) if counts[code]>1 else code
        result[key]=(n,cells)
    return result,extras

def validate_alignment(sheets):
    indexes={}
    extras={}
    for name,rows in sheets.items():
        if re.match(r"^1\.(?:[2-9]|1[0-4])\b",name):
            indexes[name],extras[name]=source_index(rows)
    if len(indexes)!=13 or any(s not in indexes for s in SHEETS):
        raise ValueError("Expected 13 aligned source data sheets")
    base=indexes[SHEETS[0]]
    counts=Counter(cells["A"].strip() for _,cells in base.values())
    if len(counts)!=2886 or len(base)!=2887:
        raise ValueError("Unexpected pinned source identity/row count: "+str((len(counts),len(base))))
    for name,index in indexes.items():
        if set(index)!=set(base): raise ValueError("Food code alignment mismatch "+name)
        for code,(n,cells) in index.items():
            bn,bc=base[code]
            if n!=bn or cells.get("A","").strip()!=bc.get("A","").strip() or cells.get("B","").strip()!=bc.get("B","").strip() or cells.get("D","").strip()!=bc.get("D","").strip():
                raise ValueError("Food code row/name/group mismatch "+name+" "+code)
    return indexes,extras

def parse_value(raw):
    v=(raw or "").strip()
    if not v: return None,"blank"
    if v.casefold()=="tr": return None,"trace"
    if v.casefold()=="n": return None,"unquantified"
    try:
        x=Decimal(v)
    except InvalidOperation:
        return None,"unrecognized-marker"
    if not x.is_finite() or x<0: return None,"invalid-number"
    f=float(x)
    if not math.isfinite(f): return None,"invalid-number"
    return f,"reported-zero" if x==0 else "reported"

def resolve_columns(sheets,policy,keys):
    if set(policy["mapping"]) & set(policy["held"]) or set(policy["mapping"]) | set(policy["held"]) != set(keys):
        raise ValueError("Incomplete/overlapping canonical mapping policy")
    result={}
    for key,(sheet,acronym,header) in policy["mapping"].items():
        rows=sheets[sheet]
        matching=[col for col,value in rows[2].items() if value.strip()==acronym]
        if len(matching)!=1 or rows[1].get(matching[0],"").strip()!=header:
            raise ValueError("Source header mismatch "+key+" "+sheet+" "+acronym)
        result[key]=(sheet,matching[0],acronym,header)
    return result

def make_record(code,indexes,columns,policy,keys):
    n,base=indexes[SHEETS[0]][code]
    source_code=base["A"].strip()
    duplicate=code!=source_code
    group=base.get("D","").strip()
    if not re.fullmatch(r"[A-Z]{1,3}",group): raise ValueError("Unknown source group "+code+" "+group)
    basis="per100ml" if group.startswith("Q") else "per100g"
    observations={}
    for sheet in SHEETS:
        row,values=indexes[sheet][code]
        observations[sheet]={"row":row,"cells":values}
    values={}
    for key in keys:
        if key in columns:
            sheet,col,acronym,header=columns[key]
            raw=indexes[sheet][code][1].get(col,"")
            amount,status=parse_value(raw)
            if duplicate:
                amount=None;status="held-duplicate-source-code"
            elif basis!="per100g":
                amount=None;status="held-volume-basis"
            values[key]={"amount":amount,"status":status,"sheet":sheet,"cell":col+str(n),"sourceField":acronym,"sourceHeader":header,"raw":raw}
        else:
            hold=policy["held"][key]
            values[key]={"amount":None,"status":"held-definition" if hold.get("field") else "unavailable","reason":hold["reason"],"sourceField":hold.get("field")}
    edible,edible_status=parse_value(base.get("H",""))
    gravity,gravity_status=parse_value(base.get("I",""))
    return {"datasetId":policy["datasetId"],"recordId":code,"sourceCode":source_code,"duplicateSourceCode":duplicate,"sourceName":base["B"].strip(),"group":group,"basis":basis,"row":n,"description":base.get("C",""),"references":base.get("F",""),"footnote":base.get("G",""),"edibleProportion":{"raw":base.get("H",""),"amount":edible,"status":edible_status},"specificGravity":{"raw":base.get("I",""),"amount":gravity,"status":gravity_status},"nutrients":values,"sourceObservations":observations,"missingCore":[k for k in CORE if values[k]["amount"] is None],"portionCandidates":[],"publicationStatus":"review-only","publicationBlockers":["canonical carbohydrate definition unresolved","food-specific default portion evidence not supplied","identity/preparation and rights review required"]+(["ambiguous repeated source code; no canonical mapping"] if duplicate else [])}

def build_review(path,out,policy,keys):
    sheets=read_workbook(path)
    indexes,extras=validate_alignment(sheets)
    columns=resolve_columns(sheets,policy,keys)
    records=[make_record(code,indexes,columns,policy,keys) for code in sorted(indexes[SHEETS[0]])]
    if any(r["publicationStatus"]!="review-only" or r["portionCandidates"] for r in records):
        raise ValueError("Unexpected publication eligibility")
    out.mkdir(parents=True,exist_ok=True)
    db_path=out/"cofid-review.db"
    db_path.unlink(missing_ok=True)
    with sqlite3.connect(db_path) as db:
        db.executescript("""
        pragma foreign_keys=on;
        create table source_food(record_id text primary key,name text not null,source_group text not null,basis text not null check(basis in ('per100g','per100ml')),source_row integer not null,description text not null,record_json text not null check(json_valid(record_json))) strict;
        create table source_nutrient(record_id text not null references source_food(record_id),nutrient_key text not null,amount real,status text not null,observation_json text not null check(json_valid(observation_json)),primary key(record_id,nutrient_key)) strict;
        create index source_food_name on source_food(name);
        create index source_nutrient_key on source_nutrient(nutrient_key,record_id);
        """)
        for r in records:
            db.execute("insert into source_food values (?,?,?,?,?,?,?)",(r["recordId"],r["sourceName"],r["group"],r["basis"],r["row"],r["description"],json.dumps(r,ensure_ascii=False,separators=(",",":"),allow_nan=False)))
            for k,v in r["nutrients"].items():
                db.execute("insert into source_nutrient values (?,?,?,?,?)",(r["recordId"],k,v["amount"],v["status"],json.dumps(v,ensure_ascii=False,separators=(",",":"),allow_nan=False)))
        if db.execute("pragma integrity_check").fetchone()[0]!="ok" or db.execute("pragma foreign_key_check").fetchall(): raise ValueError("Review DB integrity failed")
        if db.execute("select count(*) from source_nutrient").fetchone()[0]!=len(records)*len(keys): raise ValueError("Canonical slot count mismatch")
        if db.execute("select count(*) from source_nutrient where nutrient_key='carbohydrates' and amount is not null").fetchone()[0]: raise ValueError("Unsafe carbohydrate mapping")
        db.commit()
        db.execute("vacuum")
    inventory=[{k:r[k] for k in ("recordId","sourceCode","duplicateSourceCode","sourceName","group","basis","description","edibleProportion","specificGravity","missingCore","publicationStatus","publicationBlockers")} for r in records]
    targets=[]
    for t in policy["targets"]:
        term=" "+norm(t)+" "
        matches=[{"recordId":r["recordId"],"name":r["sourceName"],"group":r["group"],"basis":r["basis"]} for r in records if term in " "+norm(r["sourceName"])+" "]
        targets.append({"target":t,"matches":matches,"status":"identity review required" if matches else "no source-name match"})
    coverage={k:dict(Counter(r["nutrients"][k]["status"] for r in records)) for k in keys}
    report={"schemaVersion":1,"datasetId":policy["datasetId"],"workbookSha256":digest(path),"status":"normalized-review-only","recordCount":len(records),"distinctSourceCodes":len(set(r["sourceCode"] for r in records)),"duplicateSourceRows":[{"recordId":r["recordId"],"sourceCode":r["sourceCode"],"name":r["sourceName"],"row":r["row"]} for r in records if r["duplicateSourceCode"]],"dataSheetCount":len(indexes),"basisCounts":dict(Counter(r["basis"] for r in records)),"mappedFieldCount":len(columns),"heldOrUnavailableFieldCount":len(keys)-len(columns),"nutrientSlots":len(keys)*len(records),"coverage":coverage,"coreComplete":sum(not r["missingCore"] for r in records),"publishedFoods":0,"numericPositiveSpecificGravity":sum(r["specificGravity"]["amount"] is not None and r["specificGravity"]["amount"]>0 for r in records),"sourcePortions":0,"nonFoodRows":extras,"targetSearches":targets,"reviewDb":{"name":db_path.name,"bytes":db_path.stat().st_size,"sha256":digest(db_path)},"attribution":policy["attribution"],"guide":policy["guide"],"publicationGate":policy["publicationGate"]}
    for name,data in [("cofid-review-report.json",report),("cofid-source-inventory.json",inventory)]:
        (out/name).write_text(json.dumps(data,ensure_ascii=False,indent=2,allow_nan=False)+"\n",encoding="utf8")
    return report

def main():
    cfg=json.loads(pathlib.Path("catalog/supplemental-sources.json").read_text())
    source=next(x for x in cfg["datasets"] if x["id"]=="uk-cofid-2021")
    path=ROOT/"uk-cofid-2021.xlsx"
    if not path.exists() or not source["sha256"] or digest(path)!=source["sha256"]:
        raise ValueError("Pinned CoFID workbook absent or checksum mismatch")
    policy=json.loads(pathlib.Path("catalog/cofid-mapping.json").read_text())
    keys=list(json.loads(pathlib.Path("catalog/nutrient-units.json").read_text()))
    r=build_review(path,ROOT/"evidence"/"cl1d-cofid",policy,keys)
    print(json.dumps({k:v for k,v in r.items() if k not in ("coverage","nonFoodRows","targetSearches")},ensure_ascii=False))

if __name__=="__main__":
    main()
