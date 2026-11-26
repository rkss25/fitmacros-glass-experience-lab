"""Bounded supplemental source acquisition on the approved GitHub runner only.
No normalization or redistribution; a receipt is inspection evidence, not a source-lock update.
"""
import hashlib, json, posixpath, pathlib, urllib.request, urllib.parse, zipfile
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

root = pathlib.Path("catalog/.staging")
out = root / "evidence" / "supplemental-sources.json"
out.parent.mkdir(parents=True, exist_ok=True)
config = json.loads(pathlib.Path("catalog/supplemental-sources.json").read_text())
ns = {"x":"http://schemas.openxmlformats.org/spreadsheetml/2006/main",
      "r":"http://schemas.openxmlformats.org/officeDocument/2006/relationships"}
tag = "{"+ns["x"]+"}"
def text(el):
    return "".join(x.text or "" for x in el.iter(tag+"t"))
def inspect(path):
    with zipfile.ZipFile(path) as z:
        infos = z.infolist()
        if len(infos)>256 or sum(x.file_size for x in infos)>150*1024*1024:
            raise ValueError("Workbook expansion exceeds inspection bounds")
        if z.testzip() is not None:
            raise ValueError("Workbook CRC failure")
        shared = []
        if "xl/sharedStrings.xml" in z.namelist():
            shared = [text(el) for el in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(tag+"si")]
        rels = {e.attrib["Id"]:e.attrib["Target"] for e in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
        workbook = ET.fromstring(z.read("xl/workbook.xml"))
        result=[]
        for sheet in workbook.findall(".//x:sheet",ns):
            target=rels[sheet.attrib["{"+ns["r"]+"}id"]]
            member=posixpath.normpath(target.lstrip("/") if target.startswith("/") else posixpath.join("xl",target))
            if not member.startswith("xl/worksheets/") or member not in z.namelist():
                raise ValueError("Unexpected worksheet member")
            count=0; data_rows=0; first_values=set(); headers=[]
            with z.open(member) as stream:
                for _,row in ET.iterparse(stream,events=("end",)):
                    if row.tag != tag+"row": continue
                    index=int(row.attrib.get("r",count+1))
                    count+=1
                    values=[]
                    for c in row.findall(tag+"c"):
                        v=c.find(tag+"v")
                        value=(v.text or "") if v is not None else ""
                        if c.attrib.get("t")=="s" and value: value=shared[int(value)]
                        elif c.attrib.get("t")=="inlineStr": value=text(c)
                        if value: values.append({"cell":c.attrib.get("r",""),"value":value})
                    if index<=3: headers.append({"row":index,"cells":values})
                    elif values:
                        data_rows+=1
                        first=next((v["value"] for v in values if v["cell"]=="A"+str(index)),None)
                        if first: first_values.add(first)
                    row.clear()
            result.append({"name":sheet.attrib["name"],"rowsWithCellsAfterHeader":data_rows,"distinctNonblankColumnAAfterHeader":len(first_values),"headerRows":headers})
        if not result: raise ValueError("Workbook has no worksheets")
        return result
receipts=[]
for source in config["datasets"]:
    receipt={k:source[k] for k in ("id","release","publisher","url","rights","attribution","sha256")}
    receipt["retrievedAt"]=datetime.now(timezone.utc).isoformat()
    path=root/(source["id"]+".xlsx")
    partial=path.with_suffix(".part")
    try:
        if urllib.parse.urlparse(source["url"]).hostname!="assets.publishing.service.gov.uk":
            raise ValueError("Unexpected supplemental source host")
        req=urllib.request.Request(source["url"],headers={"User-Agent":"fitmacros-catalog-source-inspection/1"})
        h=hashlib.sha256(); size=0
        with urllib.request.urlopen(req,timeout=25) as response, partial.open("wb") as f:
            final=response.geturl()
            if urllib.parse.urlparse(final).hostname!="assets.publishing.service.gov.uk": raise ValueError("Unexpected redirect host")
            while True:
                chunk=response.read(65536)
                if not chunk: break
                size+=len(chunk)
                if size>source["maximumBytes"]: raise ValueError("Download exceeds approved bounds")
                h.update(chunk);f.write(chunk)
        digest=h.hexdigest()
        if source["sha256"] and digest!=source["sha256"]: raise ValueError("Supplemental checksum mismatch")
        sheets=inspect(partial)
        partial.replace(path)
        receipt.update(status="inspected-not-ingested",actualSha256=digest,bytes=size,finalUrl=final,worksheets=sheets,notes="Column A counts are inspection observations, not verified canonical food count. Nutrient definitions, basis, source permissions and portions require separate review.")
    except Exception as e:
        partial.unlink(missing_ok=True)
        path.unlink(missing_ok=True)
        receipt.update(status="blocked",error=type(e).__name__+": "+str(e)[:600])
    receipts.append(receipt)
out.write_text(json.dumps({"schemaVersion":1,"status":"supplemental-inspection-only","receipts":receipts},ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"supplemental": [{k:v for k,v in r.items() if k!="worksheets"} | {"worksheets":[{"name":s["name"],"rows":s["rowsWithCellsAfterHeader"],"columnA":s["distinctNonblankColumnAAfterHeader"]} for s in r.get("worksheets",[])]} for r in receipts]},ensure_ascii=False))
