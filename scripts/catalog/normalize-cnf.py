"""Review pinned CNF 2026 relational source. No automatic publication or source merges."""
import csv,io,hashlib,json,math,pathlib,re,shutil,subprocess,tempfile,zipfile
from collections import Counter,defaultdict
from decimal import Decimal,InvalidOperation
ROOT=pathlib.Path("catalog/.staging")
KEYS=("calories","protein","carbohydrates","total_fat")
TABLES={"Food_Name.csv":5993,"CNF_Food_Group.csv":23,"Food_Source.csv":16,"Nutrient_Name.csv":173,"Nutrient_Source.csv":21,"Nutrient_Amount.csv":565409,"Measure_Name.csv":1494,"Measure_Type.csv":3,"Measure_Weight_Conversion.csv":29868}
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def unique(rows,fields):
    result={}
    for row in rows:
        key=tuple(row[f] for f in fields)
        if not all(key) or key in result:raise ValueError("Empty or duplicate identity "+repr((fields,key)))
        result[key]=row
    return result
def parse_amount(raw):
    if not raw.strip():return None,"blank"
    try:d=Decimal(raw)
    except InvalidOperation:return None,"unrecognized-marker"
    if not d.is_finite() or d<0:return None,"invalid-number"
    v=float(d)
    if not math.isfinite(v):return None,"invalid-number"
    return v,"reported-zero" if d==0 else "reported"
def read_csv(z,name):
    with z.open(name) as f:
        reader=csv.DictReader(io.TextIOWrapper(f,encoding="utf-8-sig",newline=""))
        if not reader.fieldnames or len(set(reader.fieldnames))!=len(reader.fieldnames):raise ValueError("Invalid header "+name)
        rows=[r for r in reader if any(r.values())]
        if any(None in r or any(v is None for v in r.values()) for r in rows):raise ValueError("Malformed row "+name)
        if len(rows)!=TABLES[name]:raise ValueError("Pinned row count mismatch "+name+" "+str(len(rows)))
        return rows
def doc_evidence(z,out):
    # The exact English guides are embedded in the pinned official release.
    names=["Canadian nutrient file_database structure and file content description 2026.pdf","Canadian nutrient file_users guide 2026.pdf"]
    result=[]
    for name in names:
        data=z.read(name)
        r={"name":name,"sha256":hashlib.sha256(data).hexdigest(),"bytes":len(data)}
        if not shutil.which("pdftotext"):
            # Exact embedded reference guides only, not the raw source archive.
            # Private engineering evidence; no redistribution in the application.
            filename="cnf-structure-guide.pdf" if "structure" in name else "cnf-users-guide.pdf"
            (out/filename).write_bytes(data)
            r.update(status="exact-pdf-for-review",pdfFile=filename)
            result.append(r);continue
        with tempfile.TemporaryDirectory(dir=ROOT) as td:
            p=pathlib.Path(td)/"guide.pdf";p.write_bytes(data)
            proc=subprocess.run(["pdftotext","-layout",str(p),"-"],capture_output=True,timeout=30,check=True)
            text=proc.stdout.decode("utf8")
        # Preserve full page-delimited guide text for private engineering evidence, not app redistribution.
        dest="cnf-structure-guide.txt" if "structure" in name else "cnf-users-guide.txt"
        (out/dest).write_text(text,encoding="utf8")
        r.update(status="text-extracted",textFile=dest,textSha256=sha(out/dest));result.append(r)
    return result
def build_review(path,out,policy,keys):
    out.mkdir(parents=True,exist_ok=True)
    with zipfile.ZipFile(path) as z:
        if z.testzip() is not None or len(z.namelist())!=len(set(z.namelist())):raise ValueError("Archive integrity")
        if len(z.namelist())>64 or sum(x.file_size for x in z.infolist())>350*1024*1024:raise ValueError("Archive expansion")
        tables={n:read_csv(z,n) for n in TABLES}
        docs=doc_evidence(z,out)
    foods=unique(tables["Food_Name.csv"],["Food_Code"])
    groups=unique(tables["CNF_Food_Group.csv"],["CNF_Food_Group_Code"])
    food_sources=unique(tables["Food_Source.csv"],["Food_Source_Code"])
    nutrient_names=unique(tables["Nutrient_Name.csv"],["Nutrient_Code"])
    nutrient_sources=unique(tables["Nutrient_Source.csv"],["Nutrient_Source_Code"])
    measure_names=unique(tables["Measure_Name.csv"],["Measure_Code"])
    measure_types=unique(tables["Measure_Type.csv"],["Measure_Type_Code"])
    if set(policy["mapping"])&set(policy["held"]) or set(policy["mapping"])|set(policy["held"])!=set(keys):raise ValueError("Incomplete canonical map")
    reverse={}
    for k,(code,unit,name,tag) in policy["mapping"].items():
        d=nutrient_names.get((code,))
        if d is None or (d["Nutrient_Unit"],d["Nutrient_Name_EN"],d["Tagname"])!=(unit,name,tag):raise ValueError("Exact dictionary mismatch "+k)
        if code in reverse:raise ValueError("Duplicate nutrient mapping")
        reverse[code]=k
    if measure_types[("6",)]["Measure_Type_Description_EN"]!="User-defined":raise ValueError("Measure type contract mismatch")
    observations=defaultdict(lambda:defaultdict(list)); orphan_nutrients=[]; markers=Counter()
    for r in tables["Nutrient_Amount.csv"]:
        f,n,src=r["Food_Code"],r["Nutrient_Code"],r["Nutrient_Source_Code"]
        if (f,) not in foods or (n,) not in nutrient_names or (src,) not in nutrient_sources:
            orphan_nutrients.append({k:r[k] for k in ("Food_Code","Nutrient_Code","Nutrient_Source_Code")});continue
        if n in reverse:
            observations[f][reverse[n]].append(r)
            markers[parse_amount(r["Nutrient_Amount"])[1]]+=1
    measures=defaultdict(list);orphan_measures=[];type_counts=Counter();seen_measure=Counter()
    for r in tables["Measure_Weight_Conversion.csv"]:
        f,t,m=r["Food_Code"],r["Measure_Type_Code"],r["Measure_Code"]
        type_counts[t]+=1
        if (f,) not in foods or (t,) not in measure_types or (m,) not in measure_names:
            orphan_measures.append({"foodCode":f,"typeCode":t,"measureCode":m});continue
        seen_measure[(f,t,m)]+=1
        amount,status=parse_amount(r["Measure_Weight_Conversion"])
        if t=="6":
            measures[f].append({"measureCode":m,"typeCode":t,"label":measure_names[(m,)]["Measure_Description_and_Unit_EN"],"rawWeight":r["Measure_Weight_Conversion"],"numericWeight":amount,"status":status,"updated":r["Measure_Weight_Conversion_Last_Updated_Date"]})
    inventory=[];coverage={k:Counter() for k in keys};duplicate_nutrients=[];duplicate_measures=[];normalized=[]
    for (code,),f in sorted(foods.items(),key=lambda x:int(x[0][0])):
        if (f["CNF_Food_Group_Code"],) not in groups or (f["Food_Source_Code"],) not in food_sources or not f["Food_Description_EN"].strip():raise ValueError("Invalid food foreign key or description "+code)
        nutrients={}
        for k in keys:
            vals=observations[code].get(k,[])
            if k in policy["held"]:value,status=None,"held-definition"
            elif len(vals)>1:
                value,status=None,"duplicate-source-observation"
                duplicate_nutrients.append({"foodCode":code,"key":k,"observations":vals})
            elif not vals:value,status=None,"absent"
            else:value,status=parse_amount(vals[0]["Nutrient_Amount"])
            coverage[k][status]+=1
            nutrients[k]={"amount":value,"status":status,"observations":vals}
        portions=[]
        for p in sorted(measures[code],key=lambda x:int(x["measureCode"])):
            if seen_measure[(code,p["typeCode"],p["measureCode"])]!=1:
                duplicate_measures.append({"foodCode":code,**p});continue
            if p["numericWeight"] is not None and p["numericWeight"]>0:portions.append(p)
        missing=[k for k in KEYS if nutrients[k]["amount"] is None]
        base={"foodCode":code,"description":f["Food_Description_EN"],"alternateDescription":f["Alternate_Description_EN"],"groupCode":f["CNF_Food_Group_Code"],"group":groups[(f["CNF_Food_Group_Code"],)]["CNF_Food_Group_Description_EN"],"foodSourceCode":f["Food_Source_Code"],"foodSource":food_sources[(f["Food_Source_Code"],)]["Food_Source_Description_EN"],"usdaNdbCode":f["USDA_NDB_Code"],"comment":f["Comment_EN"],"scientificName":f["ScientificName"],"missingCore":missing,"userDefinedMeasures":portions,"core":{k:nutrients[k]["amount"] for k in KEYS},"publicationStatus":"review-only"}
        inventory.append(base)
        normalized.append({**base,"nutrients":nutrients})
    # Full provenance retained in staging, not committed or uploaded as a raw source archive.
    (ROOT/"cnf-normalized-review.json").write_text(json.dumps(normalized,ensure_ascii=False,separators=(",",":"),allow_nan=False),encoding="utf8")
    targets=[]
    for term in policy["targetTerms"]:
        pattern=re.compile(r"(?<!\w)"+re.escape(term)+r"(?!\w)",re.I)
        matches=[{k:r[k] for k in ("foodCode","description","group","foodSource","usdaNdbCode","core","missingCore","userDefinedMeasures")} for r in inventory if pattern.search(r["description"])]
        targets.append({"term":term,"matches":matches})
    report={"schemaVersion":1,"status":"normalized-review-only","datasetId":policy["datasetId"],"archiveSha256":sha(path),"sourceRows":{n:len(rows) for n,rows in tables.items()},"foodCount":len(inventory),"nutrientSlots":len(inventory)*len(keys),"mappedFieldCount":len(reverse),"coreComplete":sum(not r["missingCore"] for r in inventory),"positiveUserMeasureFoods":sum(bool(r["userDefinedMeasures"]) for r in inventory),"coreCompleteWithUserMeasures":sum(not r["missingCore"] and bool(r["userDefinedMeasures"]) for r in inventory),"coverage":{k:dict(v) for k,v in coverage.items()},"measureTypeCounts":dict(type_counts),"orphanNutrients":orphan_nutrients,"orphanMeasures":orphan_measures,"duplicateNutrientObservations":duplicate_nutrients,"duplicateMeasureRows":duplicate_measures,"guideEvidence":docs,"publishedFoods":0,"publicationBlockers":["review release guide for nutrient and measure basis and redistribution terms","select explicit food and measure IDs, verify meaningful distinct identity and provenance","integrate through existing master compiler; no automatic publication"]}
    for name,data in [("cnf-review-report.json",report),("cnf-source-inventory.json",inventory),("cnf-target-review.json",targets)]:
        (out/name).write_text(json.dumps(data,ensure_ascii=False,indent=2,allow_nan=False)+"\n",encoding="utf8")
    print(json.dumps({k:v for k,v in report.items() if k not in ("coverage","orphanNutrients","orphanMeasures","duplicateNutrientObservations","duplicateMeasureRows")}|{"orphanNutrientCount":len(orphan_nutrients),"orphanMeasureCount":len(orphan_measures),"duplicateNutrientCount":len(duplicate_nutrients),"duplicateMeasureCount":len(duplicate_measures)},ensure_ascii=False))
def main():
    cfg=json.loads(pathlib.Path("catalog/cnf-source-candidate.json").read_text())
    path=ROOT/"ca-cnf-2026.zip"
    if not path.exists() or not cfg["sha256"] or sha(path)!=cfg["sha256"]:raise ValueError("Pinned CNF bytes absent or changed")
    policy=json.loads(pathlib.Path("catalog/cnf-mapping.json").read_text())
    keys=list(json.loads(pathlib.Path("catalog/nutrient-units.json").read_text()))
    build_review(path,ROOT/"evidence"/"cl1d-cnf",policy,keys)
if __name__=="__main__":main()
