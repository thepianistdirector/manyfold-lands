"""Check the current registry with the same JSON reader as repo-checks."""
import json
from pathlib import Path
import unittest


class ReviewModels(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        path = Path(__file__).resolve().parents[1] / ".github/review-models.json"
        with path.open(encoding="utf-8") as policy:
            cls.models = json.load(policy)["models"]

    def test_exact_current_openai_key(self):
        self.assertEqual([k for k, v in self.models.items() if v == "openai"], ["gpt-6.3-astra"])
        for alias in ("gpt-6.2-astra", "gpt", "gpt-6.3", "gpt-6.3-astra-high"):
            self.assertNotIn(alias, self.models)

    def test_independent_family_candidates(self):
        # This checks the family inputs only. Approval belongs to the external reviewer.
        author = self.models["gpt-6.3-astra"]
        candidates = {model for model, provider in self.models.items() if provider != author}
        self.assertNotIn("gpt-6.3-astra", candidates)
        self.assertIn("claude-opus-5-5", candidates)
        self.assertIn("gemini-4-neon", candidates)
        self.assertEqual(self.models["claude-opus-5-5"], "anthropic")
        for suffix in ("", "-high", "-medium"):
            self.assertEqual(self.models["gemini-4-neon" + suffix], "google")


if __name__ == "__main__":
    unittest.main()
