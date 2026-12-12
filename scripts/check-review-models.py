"""Check model families without letting a duplicate JSON key hide a mapping."""
import io
import json
from pathlib import Path
import unittest


def unique_keys(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate registry key: {key}")
        result[key] = value
    return result


def read_models(policy):
    return json.load(policy, object_pairs_hook=unique_keys)["models"]


class ReviewModels(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        path = Path(__file__).resolve().parents[1] / ".github/review-models.json"
        with path.open(encoding="utf-8") as policy:
            cls.models = read_models(policy)

    def test_rejects_duplicate_keys_before_provider_lookup(self):
        for text in (
            '{"models":{"gpt-6.3-astra":"google","gpt-6.3-astra":"openai"}}',
            '{"models":{},"models":{"gpt-6.3-astra":"openai"}}',
        ):
            with self.subTest(text=text), self.assertRaises(ValueError):
                read_models(io.StringIO(text))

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
