import importlib.util,pathlib,unittest
spec=importlib.util.spec_from_file_location("cnf",pathlib.Path(__file__).resolve().parents[1]/"scripts/catalog/normalize-cnf.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class CNF(unittest.TestCase):
    def test_numeric_markers(self):
        self.assertEqual(m.parse_amount("0"),(0.0,"reported-zero"))
        self.assertEqual(m.parse_amount("1.125"),(1.125,"reported"))
        self.assertEqual(m.parse_amount(""),(None,"blank"))
        self.assertEqual(m.parse_amount("Tr"),(None,"unrecognized-marker"))
        self.assertEqual(m.parse_amount("-1"),(None,"invalid-number"))
    def test_unique_identity(self):
        self.assertEqual(m.unique([{"code":"1"}],["code"])[("1",)]["code"],"1")
        with self.assertRaisesRegex(ValueError,"duplicate"):
            m.unique([{"code":"1"},{"code":"1"}],["code"])
        with self.assertRaisesRegex(ValueError,"Empty"):
            m.unique([{"code":""}],["code"])
if __name__=="__main__":unittest.main()
