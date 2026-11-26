"""Acquire and inspect the official CNF 2026 relational archive on the approved runner."""
import csv, hashlib, io, json, pathlib, urllib.request, urllib.parse, zipfile
from collections import Counter
ALLOWED_HOSTS={"open.canada.ca","ouvert.canada.ca","opencanada.blob.core.windows.net"}
def validate_url(url):
    p=urllib.parse.urlparse(url)
    if p.scheme!="https" or p.hostname not in ALLOWED_HOSTS or p.username or p.password or p.port not in (None,443):
        raise ValueError("Unexpected source or redirect host "+str(p.hostname))
class OfficialRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        validate_url(newurl)
        return super().redirect_request(req,fp,code,msg,headers,newurl)
def main():
    root=pathlib.Path("catalog/.staging")
    config=json.loads(pathlib.Path("catalog/cnf-source-candidate.json").read_text())
    out=root/"evidence"/"cnf-2026-inspection.json"
    out.parent.mkdir(parents=True,exist_ok=True)
    path=root/"ca-cnf-2026.zip"
    partial=path.with_suffix(".part")
    receipt={"id":config["id"],"url":config["url"],"status":"blocked"}
    try:
        validate_url(config["url"])
        opener=urllib.request.build_opener(OfficialRedirect())
        req=urllib.request.Request(config["url"],headers={"User-Agent":"fitmacros-catalog-inspection/1"})
        size=0;h=hashlib.sha256()
        with opener.open(req,timeout=30) as r,partial.open("wb") as f:
            final=r.geturl()
            validate_url(final)
            while True:
                b=r.read(65536)
                if not b:break
                size+=len(b)
                if size>config["maximumBytes"]:raise ValueError("Archive size limit")
                h.update(b);f.write(b)
        sha=h.hexdigest()
        if config["sha256"] and sha!=config["sha256"]:raise ValueError("Pinned source mismatch")
        members=[]
        with zipfile.ZipFile(partial) as z:
            infos=z.infolist()
            if len(infos)>64 or sum(x.file_size for x in infos)>350*1024*1024 or z.testzip() is not None:raise ValueError("Archive integrity or expansion limit")
            for item in sorted(infos,key=lambda x:x.filename):
                if item.is_dir():continue
                if not item.filename.lower().endswith(".csv"):
                    members.append({"name":item.filename,"bytes":item.file_size,"kind":"other"});continue
                with z.open(item) as f:
                    # Official CSV files are UTF-8; don't silently replace undecodable data.
                    rows=csv.reader(io.TextIOWrapper(f,encoding="utf-8-sig",newline=""))
                    header=next(rows,None)
                    if not header or len(set(header))!=len(header):raise ValueError("Invalid CSV header "+item.filename)
                    samples=[];count=0;bad=0
                    dictionary="nutrient_name" in item.filename.lower() or "measure_type" in item.filename.lower()
                    for row in rows:
                        if not any(row):continue
                        count+=1
                        if len(row)!=len(header):bad+=1
                        if len(samples)<(1000 if dictionary else 5):samples.append(row)
                    if bad:raise ValueError("CSV row width mismatch "+item.filename)
                    members.append({"name":item.filename,"bytes":item.file_size,"kind":"csv","columns":header,"rows":count,"samples":samples,"dictionaryTruncated":dictionary and count>len(samples)})
        partial.replace(path)
        receipt.update(status="inspected-not-ingested",actualSha256=sha,bytes=size,finalUrl=urllib.parse.urlsplit(final)._replace(query="",fragment="").geturl(),members=members)
    except Exception as e:
        partial.unlink(missing_ok=True);path.unlink(missing_ok=True)
        receipt["error"]=type(e).__name__+": "+str(e)[:600]
    out.write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
    print(json.dumps({**{k:v for k,v in receipt.items() if k!="members"},"members":[{k:v for k,v in m.items() if k!="samples"} for m in receipt.get("members",[])]},ensure_ascii=False))
if __name__=="__main__":main()
