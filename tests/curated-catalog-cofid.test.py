import importlib.util
import pathlib
import unittest
spec=importlib.util.spec_from_file_location("cofid",pathlib.Path(__file__).resolve().parents[1]/"scripts/catalog/normalize-cofid.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class CoFID(unittest.TestCase):
    def test_markers(self):
        self.assertEqual(m.parse_value("0"),(0.0,"reported-zero"))
        self.assertEqual(m.parse_value("Tr"),(None,"trace"))
        self.assertEqual(m.parse_value("N"),(None,"unquantified"))
        self.assertEqual(m.parse_value(""),(None,"blank"))
        self.assertEqual(m.parse_value("NaN"),(None,"invalid-number"))
        self.assertEqual(m.parse_value("1.25"),(1.25,"reported"))
        self.assertEqual(m.parse_value("-1"),(None,"invalid-number"))
    def test_identity(self):
        rows={4:{"A":"11-001","B":"Test","D":"A"},5:{"A":"11-002","B":"Test 2","D":"A"},6:{"B":"note"}}
        index,extra=m.source_index(rows)
        self.assertEqual(set(index),{"11-001","11-002"});self.assertEqual(extra[0]["row"],6)
        repeated,_=m.source_index({4:rows[4],5:rows[4]})
        self.assertEqual(set(repeated),{"11-001@row4","11-001@row5"})
        self.assertEqual(repeated["11-001@row5"][0],5)
    def test_definition_and_volume_hold(self):
        keys=["calories","carbohydrates"]
        columns={"calories":("1.3 Proximates","M","KCALS","Energy (kcal) (kcal)")}
        policy={"datasetId":"test","held":{"carbohydrates":{"field":"CHO","reason":"available monosaccharides not total"}}}
        for group in ("A","QA"):
            cells={"A":"11-001","B":"Test","D":group,"M":"12","L":"15"}
            indexes={s:{"11-001":(4,cells)} for s in m.SHEETS}
            # Include the remaining two core keys as held in the synthetic policy.
            p={**policy,"held":{**policy["held"],"protein":{"reason":"fixture"},"total_fat":{"reason":"fixture"}}}
            r=m.make_record("11-001",indexes,columns,p,keys+["protein","total_fat"])
            self.assertIsNone(r["nutrients"]["carbohydrates"]["amount"])
            self.assertEqual(r["nutrients"]["calories"]["amount"],12 if group=="A" else None)
            self.assertEqual(r["portionCandidates"],[])
            self.assertEqual(r["publicationStatus"],"review-only")
            duplicate={s:{"11-001@row4":(4,cells)} for s in m.SHEETS}
            d=m.make_record("11-001@row4",duplicate,columns,p,keys+["protein","total_fat"])
            self.assertTrue(d["duplicateSourceCode"])
            self.assertEqual(d["sourceCode"],"11-001")
            self.assertIsNone(d["nutrients"]["calories"]["amount"])
            self.assertEqual(d["nutrients"]["calories"]["status"],"held-duplicate-source-code")
            self.assertEqual(d["sourceObservations"]["1.3 Proximates"]["cells"]["M"],"12")
    def test_header_fail_closed(self):
        p={"mapping":{"protein":["s","PROT","Protein (g)"]},"held":{}}
        self.assertEqual(m.resolve_columns({"s":{1:{"J":"Protein (g)"},2:{"J":"PROT"}}},p,["protein"])["protein"][1],"J")
        with self.assertRaisesRegex(ValueError,"header mismatch"):
            m.resolve_columns({"s":{1:{"J":"Protein (mg)"},2:{"J":"PROT"}}},p,["protein"])
if __name__=="__main__": unittest.main()
