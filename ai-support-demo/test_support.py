import unittest
from unittest.mock import patch
import support


class SupportTest(unittest.TestCase):
    def test_synthetic_cases(self):
        for case, expected in zip(support.CASES, ["PAY-ID", "PAY-TIME", "PAY-REVIEW", None, None]):
            with self.subTest(case=case):
                result = support.run(support.CASES[case][1])
                self.assertEqual((result["selected"] or {}).get("id"), expected)

    def test_time_without_id(self):
        self.assertEqual(support.run("DemoPay HTTP 405 at 09:15 UTC")["selected"]["id"], "PAY-ID")

    def test_ambiguous_or_empty_input(self):
        for ticket in ("", "DemoPay DemoStock HTTP 405", "DemoPay HTTP 405 and HTTP 712"):
            self.assertIsNone(support.run(ticket)["selected"])

    def test_drafts_and_other_products_never_call_selector(self):
        for key in ("no-match", "other-product"):
            result = support.run(support.CASES[key][1], lambda *_: self.fail("unexpected call"))
            self.assertEqual(result["candidates"], [])

    def test_out_of_scope_selection_rejected(self):
        with self.assertRaises(ValueError):
            support.run(support.CASES["first-contact"][1], lambda *_: "PAY-REVIEW")

    def test_model_can_abstain(self):
        self.assertIsNone(support.run(support.CASES["first-contact"][1], lambda *_: None)["selected"])

    def test_live_contract_with_fake_transport(self):
        import io, json
        from unittest.mock import MagicMock
        body = {"status":"completed","output":[{"content":[{"type":"output_text","text":'{"card_id":"PAY-ID"}'}]}]}
        response = MagicMock()
        response.__enter__.return_value = io.BytesIO(json.dumps(body).encode())
        with patch.dict("os.environ", {"OPENAI_API_KEY":"synthetic"}), patch("urllib.request.urlopen", return_value=response) as send:
            result = support.run(support.CASES["first-contact"][1], support.select_live)
        payload = json.loads(send.call_args.args[0].data)
        self.assertEqual(payload["text"]["format"]["schema"]["properties"]["card_id"]["enum"], ["PAY-ID", None])
        self.assertEqual(result["selected"]["source"], "Sample case A")
