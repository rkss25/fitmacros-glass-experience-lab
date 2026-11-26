import importlib.util,io,json,pathlib,unittest
p=pathlib.Path(__file__).resolve().parents[1]/"scripts/catalog/inspect-branded.py"
spec=importlib.util.spec_from_file_location("branded_review",p)
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class BrandedReviewTests(unittest.TestCase):
    def test_streaming_exact_root(self):
        rows=[{"fdcId":i,"description":"x"*100} for i in range(20)]
        original=m.CHUNK
        try:
            m.CHUNK=17
            self.assertEqual(list(m.stream_records(io.StringIO(json.dumps({"BrandedFoods":rows})))),rows)
            for value in ['{"Other":[]}','{"BrandedFoods":[{}', '{"BrandedFoods":[{},]}','{"BrandedFoods":[]}{}']:
                with self.assertRaises(ValueError):list(m.stream_records(io.StringIO(value)))
        finally:m.CHUNK=original
    def test_exact_gtin(self):
        self.assertEqual(m.gtin("016000275263"),"00016000275263")
        for x in (16000275263,"016000275264","000000000000000"," 01234 ",None):
            self.assertIsNone(m.gtin(x))
    def test_review_holds_missing_market_mass_and_core(self):
        r={"fdcId":12,"brandName":"Cheerios","description":"Cheerios cereal","gtinUpc":"016000275263","servingSize":30,"servingSizeUnit":"ml","foodNutrients":[]}
        result=m.review(r,m.targets(r))
        self.assertEqual(result["targetFamilies"],["cheerios cereal"])
        self.assertIn("missing-market",result["reviewReasons"])
        self.assertIn("no-explicit-gram-serving",result["reviewReasons"])
        self.assertIn("missing-or-incompatible-core",result["reviewReasons"])
if __name__=="__main__":unittest.main()
