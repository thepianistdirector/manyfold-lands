"""Offline owner dispatches. Never send fixtures to GitHub."""
import base64
import copy
import unittest

import review_bound as gate


def digest(n):
    return f"{n:064x}"


def sha(n):
    return f"{n:040x}"


def model(name, effort="high"):
    return {"model": name, "effort": effort}


AUTHOR = model("gpt-6.3-astra")
OPUS = model("claude-opus-5-5")
NEON = model("gemini-4-neon")
HEAD, BASE, MERGE = sha(10), sha(7), sha(6)
SUBJECT = dict(pr=4, head=HEAD, base=BASE, merge_base=MERGE, target="main",
               author_id=17, author=AUTHOR, reviewers=[OPUS, NEON])
OWNER = dict(id=9, type="User")
ENV = dict(GITHUB_SHA=BASE, GITHUB_EVENT_NAME="repository_dispatch", GITHUB_RUN_ID="90",
           GITHUB_ACTOR_ID="9", GITHUB_RUN_ATTEMPT="1", GITHUB_REF="refs/heads/main",
           GITHUB_REPOSITORY=gate.REPO)


def review(person, number, verdict="APPROVE"):
    return dict(**person, verdict=verdict, evidence=digest(number), head=HEAD, merge_base=MERGE)


def fixed():
    rounds = []
    for n, (verdict, outcome) in enumerate([
        ("CHANGES", "FINDINGS"), ("APPROVE", "CLEAR"), ("NEEDS_EVIDENCE", "UNVERIFIED")
    ], 1):
        rounds.append(dict(round=n, head=sha(n), base=BASE, merge_base=MERGE,
                           technical=dict(**OPUS, verdict=verdict, evidence=digest(2*n)),
                           supplementary=dict(**AUTHOR, verdict=outcome, evidence=digest(2*n+1)),
                           findings=["F1"] if n == 1 else []))
    return dict(rounds=rounds, correction=dict(
        builder=AUTHOR, addresses=["F1"], change=digest(100), head=HEAD, merge_base=MERGE,
        before=dict(head=sha(3), test="cart", result="FAIL", evidence=digest(101)),
        after=dict(head=HEAD, test="cart", result="PASS", evidence=digest(102)),
        integration=dict(head=HEAD, base=BASE, result="PASS", evidence=digest(103))))


class GitHub:
    """Only the documented base files and API facts are available to the consumer."""

    def __init__(self):
        self.posts = []
        self.repo = dict(full_name=gate.REPO, owner=OWNER, default_branch="main")
        self.pr = dict(number=4, user=dict(id=17), state="open", merged=False,
                       head=dict(sha=HEAD, repo=self.repo), base=dict(sha=BASE, ref="main", repo=self.repo),
                       body="APPROVE", draft=True)
        self.workflow = dict(id=12, path=gate.WORKFLOW, state="active")
        self.run = dict(id=90, head_sha=BASE, event="repository_dispatch", actor=OWNER,
                        workflow_id=12, conclusion="success", run_attempt=1,
                        display_title="review-bound " + gate.packet("PREFLIGHT", SUBJECT, {})["key"])
        self.default = BASE
        self.drift = False
        self.reads = 0
        self.invalid_history = False
        self.files = {name: (gate.ROOT / name).read_bytes() for name in gate.FILES}

    def __call__(self, path, data=None):
        if data is not None:
            self.posts.append((path, data))
            return dict(data, creator=dict(login="github-actions[bot]"))
        if path == "":
            return self.repo
        if path == "pulls/4":
            self.reads += 1
            if self.drift and self.reads > 1:
                return dict(self.pr, head=dict(self.pr["head"], sha=sha(20)))
            return self.pr
        if path == "commits/main":
            return {"sha": self.default}
        if path.startswith("compare/"):
            a, b = path[8:].split("...")
            common = MERGE if a == BASE and b != BASE else a
            if self.invalid_history and a == sha(2):
                common = sha(29)
            return dict(merge_base_commit=dict(sha=common))
        if path.startswith("contents/"):
            name, ref = path[9:].split("?ref=")
            assert ref == BASE  # Never fetch a policy from HEAD.
            return dict(content=base64.b64encode(self.files[name]).decode())
        if path == "actions/workflows/review-bound.yml":
            return self.workflow
        if path == "actions/runs/90":
            return self.run
        if path == f"commits/{HEAD}/statuses?per_page=100":
            return [dict(data, creator=dict(login="github-actions[bot]")) for _, data in reversed(self.posts)]
        raise AssertionError(path)


def dispatch(api, kind="REVIEWS", evidence=None, subject=SUBJECT, **overrides):
    if evidence is None:
        evidence = {"reviews": [review(OPUS, 1), review(NEON, 2)]}
    event = dict(action="review-bound-v1", sender=OWNER, repository=api.repo,
                 client_payload=gate.packet(kind, subject, evidence))
    event.update(overrides)
    return gate.consume(api, event, ENV)


class Receipts(unittest.TestCase):
    def setUp(self):
        self.api = GitHub()

    def blocked(self, **kwargs):
        with self.assertRaises(gate.Blocked):
            dispatch(self.api, **kwargs)
        self.assertFalse(any(data["state"] == "success" for _, data in self.api.posts))

    def test_two_independent_families_on_exact_head(self):
        dispatch(self.api)
        [(path, status)] = self.api.posts
        self.assertEqual(path, f"statuses/{HEAD}")
        self.assertEqual((status["context"], status["state"]), ("review-bound", "success"))

    def test_other_author_families_and_strict_effort(self):
        for author, pair in [(NEON, [OPUS, AUTHOR]), (OPUS, [AUTHOR, NEON])]:
            api = GitHub()
            dispatch(api, subject=dict(SUBJECT, author=author, reviewers=pair),
                     evidence=dict(reviews=[review(pair[0], 1), review(pair[1], 2)]))
            self.assertEqual(api.posts[0][1]["state"], "success")
        for effort in ("", "unspecified", "medium", "HIGH", 1):
            self.blocked(subject=dict(SUBJECT, reviewers=[OPUS, model("gemini-4-neon", effort)]))

    def test_cannot_consume_from_candidate_or_rerun(self):
        event = dict(action="review-bound-v1", sender=OWNER, repository=self.api.repo,
                     client_payload=gate.packet("PREFLIGHT", SUBJECT, {}))
        for change in [dict(GITHUB_EVENT_NAME="pull_request"), dict(GITHUB_RUN_ATTEMPT="2"),
                       dict(GITHUB_REF="refs/heads/elsewhere"), dict(GITHUB_ACTOR_ID="17"),
                       dict(GITHUB_SHA=HEAD)]:
            with self.subTest(change=change), self.assertRaises(gate.Blocked):
                gate.consume(self.api, event, dict(ENV, **change))
        self.assertEqual(self.api.posts, [])

    def test_preserve_historical_author_without_substitution(self):
        legacy = model("gpt-6.2-astra")
        dispatch(self.api, subject=dict(SUBJECT, author=legacy))
        self.assertEqual(self.api.posts[0][1]["state"], "success")
        self.assertEqual(legacy["model"], "gpt-6.2-astra")

    def test_missing_partial_stale_invalid_and_same_family(self):
        first, second = review(OPUS, 1), review(NEON, 2)
        for pair in ([], [first], [first, first], [first, review(AUTHOR, 2)],
                     [first, review(model("gpt-6.2-astra"), 2)],
                     [first, dict(second, head=sha(1))], [first, dict(second, merge_base=BASE)],
                     [first, dict(second, verdict="CLEAR")], [first, dict(second, verdict="CHANGES")],
                     [first, dict(second, evidence=digest(1))], [first, dict(second, evidence="bad")],
                     [first, dict(second, effort="medium")], [first, dict(second, extra=True)],
                     [first, dict(second, model="gemini-4-neon-medium")]):
            with self.subTest(pair=pair):
                self.blocked(evidence=dict(reviews=pair))
        self.blocked(evidence={})
        self.blocked(evidence={"reviews": [first, second], "allowlist": [AUTHOR]})

    def test_unverified_origin_or_different_pr(self):
        self.blocked(sender=dict(id=17, type="User"))
        self.blocked(sender=dict(id=9, type="Bot"))
        self.blocked(client_payload={})
        for change in [dict(head=sha(1)), dict(merge_base=BASE), dict(base=sha(1)),
                       dict(author_id=9), dict(target="else"), dict(pr=True),
                       dict(author=model("gpt")), dict(author=model("gpt-6.3-astra", "low")),
                       dict(author=OPUS), dict(reviewers=[OPUS, AUTHOR]),
                       dict(reviewers=[NEON, model("gemini-4-neon-high")])]:
            with self.subTest(change=change):
                self.blocked(subject=dict(SUBJECT, **change))
        self.api.pr["head"]["repo"] = {"full_name": "elsewhere"}
        self.blocked()

    def test_recheck_before_status_and_protect_default(self):
        self.api.drift = True
        self.blocked()
        self.api.drift = False
        self.api.default = HEAD
        self.blocked()

    def test_three_round_terminal_correction_keeps_approval_gate_pending(self):
        dispatch(self.api, "BUILDER_FIXED", fixed())
        status = self.api.posts[-1][1]
        self.assertIn("BUILDER_FIXED", status["description"])
        self.assertEqual(status["state"], "pending")

    def test_incomplete_or_relabelled_correction(self):
        for path, value in [
            (("rounds",), fixed()["rounds"][1:]), (("rounds", 1, "round"), 3),
            (("rounds", 2, "technical", "verdict"), "CLEAR"),
            (("rounds", 1, "supplementary", "verdict"), "APPROVE"),
            (("rounds", 1, "supplementary", "effort"), "unspecified"),
            (("rounds", 0, "findings"), []), (("rounds", 0, "merge_base"), BASE),
            (("correction", "addresses"), []), (("correction", "builder"), OPUS),
            (("correction", "change"), ""), (("correction", "before", "result"), "PASS"),
            (("correction", "before", "head"), HEAD), (("correction", "after", "head"), sha(2)),
            (("correction", "after", "test"), "other"), (("correction", "integration", "base"), MERGE),
            (("correction", "after", "evidence"), digest(101))
        ]:
            evidence = copy.deepcopy(fixed())
            node = evidence
            for key in path[:-1]:
                node = node[key]
            node[path[-1]] = value
            with self.subTest(path=path):
                self.blocked(kind="BUILDER_FIXED", evidence=evidence)
        self.api.invalid_history = True
        self.blocked(kind="BUILDER_FIXED", evidence=fixed())

    def test_preflight_requires_working_trusted_consumer_and_receipt(self):
        with self.assertRaises(gate.Blocked):
            gate.preflight(self.api, SUBJECT)
        dispatch(self.api, "PREFLIGHT", {})
        self.assertEqual(self.api.posts[-1][1]["state"], "pending")
        gate.preflight(self.api, SUBJECT)
        for obj, key, value in [(self.api.workflow, "state", "disabled_manually"),
                                (self.api.run, "actor", dict(id=17)),
                                (self.api.run, "head_sha", HEAD),
                                (self.api.run, "conclusion", "failure"),
                                (self.api.run, "display_title", "other"),
                                (self.api.files, gate.WORKFLOW, b"untrusted")]:
            old = obj[key]
            obj[key] = value
            with self.subTest(key=key), self.assertRaises(gate.Blocked):
                gate.preflight(self.api, SUBJECT)
            obj[key] = old
        with self.assertRaises(gate.Blocked):
            gate.preflight(self.api, dict(SUBJECT, author=model("gpt")))

    def test_missing_consumer_wrong_payload_and_changed_target(self):
        self.api.workflow["path"] = "other"
        with self.assertRaises(gate.Blocked):
            gate.preflight(self.api, SUBJECT)
        self.api.workflow["path"] = gate.WORKFLOW
        packet = gate.packet("PREFLIGHT", SUBJECT, {})
        self.blocked(client_payload=dict(packet, key=digest(1)))
        dispatch(self.api, "PREFLIGHT", {})
        self.api.pr["base"]["sha"] = sha(20)
        with self.assertRaises(gate.Blocked):
            gate.preflight(self.api, SUBJECT)

    def test_owner_cannot_turn_a_supplementary_result_into_an_approval(self):
        self.blocked(evidence=dict(reviews=[review(OPUS, 1), review(AUTHOR, 2, "CLEAR")]))
        self.blocked(evidence=dict(reviews=[review(OPUS, 1), review(NEON, 2, "UNVERIFIED")]))
        self.blocked(subject=dict(SUBJECT, author=AUTHOR, reviewers=[OPUS, AUTHOR]),
                     evidence=dict(reviews=[review(OPUS, 1), review(AUTHOR, 2)]))

    def test_readback_requires_exact_evidence_on_live_base(self):
        evidence = dict(reviews=[review(OPUS, 1), review(NEON, 2)])
        dispatch(self.api, "REVIEWS", evidence)
        self.api.run["display_title"] = "review-bound " + gate.packet("REVIEWS", SUBJECT, evidence)["key"]
        gate.readback(self.api, SUBJECT, "REVIEWS", evidence)
        with self.assertRaises(gate.Blocked):
            gate.readback(self.api, SUBJECT, "REVIEWS", dict(reviews=[review(OPUS, 1), review(NEON, 3)]))
        self.api.pr["base"]["sha"] = sha(20)
        with self.assertRaises(gate.Blocked):
            gate.readback(self.api, SUBJECT, "REVIEWS", evidence)

    def test_historical_identity_cannot_approve_new_work(self):
        self.blocked(subject=dict(SUBJECT, author=OPUS, reviewers=[model("gpt-6.2-astra"), NEON]),
                     evidence=dict(reviews=[review(model("gpt-6.2-astra"), 1), review(NEON, 2)]))

    def test_ordinary_ci_is_read_only_and_guard_is_documented(self):
        text = (gate.ROOT / ".github/workflows/ci.yml").read_text()
        self.assertIn("test_review_bound.py", text)
        self.assertNotIn("statuses: write", text)
        self.assertIn("review_bound.py preflight", (gate.ROOT / "AGENTS.md").read_text())

    def test_duplicate_keys_are_rejected(self):
        with self.assertRaises(gate.Blocked):
            gate.decode('{"record":{"head":"x","head":"y"}}')

    def test_workflow_is_trusted_and_does_not_load_candidate_data(self):
        text = (gate.ROOT / gate.WORKFLOW).read_text()
        for phrase in ("issue_comment:", "workflow_run:", "github.sha", "persist-credentials: false",
                       "statuses: write", "python3 -I scripts/review_bound.py consume"):
            self.assertIn(phrase, text)
        for phrase in ("repository_dispatch:", "pull_request_target", "pull_request:", "github.event.pull_request",
                       "client_payload.head", "write-all", "workflow_dispatch:", "download-artifact"):
            self.assertNotIn(phrase, text)


if __name__ == "__main__":
    unittest.main()
