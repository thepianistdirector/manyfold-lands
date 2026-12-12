"""Synthetic conversations only. No GitHub calls or real review attestations."""
import base64
import copy
import hashlib
import json
import unittest
from unittest.mock import patch

import review_comments as rc
from review_bound import ASTRA, NEON, OPUS, REPO, ROOT, RUN_URL, WORKFLOW, Blocked


def sha(n):
    return f"{n:040x}"


def digest(n):
    return f"{n:064x}"


HEAD, TARGET, BASE = sha(7), sha(6), sha(5)
OWNER = dict(id=8, login="thepianistdirector", type="User")
BODY = f"Built-by: {ASTRA}\nBuilt-by-effort: high"
ENV = dict(GITHUB_SHA=TARGET, GITHUB_EVENT_NAME="issue_comment", GITHUB_RUN_ID="20",
           GITHUB_RUN_ATTEMPT="1", GITHUB_REF="refs/heads/main", GITHUB_REPOSITORY=REPO)
PLAN = [ASTRA+"@high", OPUS+"@high", NEON+"@high"]


class Fixture:
    def __init__(self, number=12):
        self.n = number
        self.repo = dict(full_name=REPO, owner=OWNER, default_branch="main", permissions=dict(push=True))
        self.pr = dict(number=number, state="open", merged=False, locked=False, user=OWNER, body=BODY,
                       head=dict(sha=HEAD, repo=self.repo), base=dict(ref="main", sha=BASE, repo=self.repo))
        self.event = dict(repository=self.repo, issue=dict(number=number, pull_request={}), action="created")
        self.posts, self.comments, self.statuses = [], [], []
        self.open = [self.pr]
        self.commit = dict(sha=HEAD, parents=[dict(sha=sha(3))])
        self.ci = dict(id=99, path=".github/workflows/ci.yml", head_sha=HEAD, event="pull_request",
                       status="completed", conclusion="success", repository=self.repo, head_repository=self.repo,
                       pull_requests=[dict(number=number)], workflow_id=42)
        self.run = dict(id=20, workflow_id=10, path=WORKFLOW, head_sha=TARGET, event="issue_comment",
                        status="completed", conclusion="failure", run_attempt=1)
        self.tip = TARGET
        self.default = TARGET
        self.records = []
        self.owner = OWNER
        self.archive = {}
        self.changed = False
        self.reads = 0

    def __call__(self, path, data=None):
        if data is not None:
            self.posts.append((path, data))
            self.statuses.insert(0, dict(data, creator=dict(login="github-actions[bot]")))
            return self.statuses[0]
        if path == "": return self.repo
        if path == "/user": return self.owner
        if path == "commits/main": return dict(sha=self.default)
        if path in ("branches/main","branches/playtest%2Fa"): return dict(commit=dict(sha=self.tip))
        if path == f"pulls/{self.n}":
            self.reads += 1
            return dict(self.pr, body="changed") if self.changed and self.reads > 1 else self.pr
        if path.startswith("compare/"):
            left, right = path[8:].split("...")
            return dict(merge_base_commit=dict(sha=BASE if left == TARGET else left))
        if path.startswith("pulls?"): return self.open
        if path.startswith(f"issues/{self.n}/comments?"): return self.comments
        if path == "commits/"+HEAD: return self.commit
        if path == "actions/runs/99": return self.ci
        if path == "actions/workflows/ci.yml": return dict(id=42, path=".github/workflows/ci.yml")
        if path == "actions/runs/20": return self.run
        if path == "actions/workflows/review-bound.yml": return dict(id=10, path=WORKFLOW, state="active")
        if path.startswith("contents/"):
            name, ref = path[9:].split("?ref=")
            assert ref == TARGET
            return dict(content=base64.b64encode((ROOT / name).read_bytes()).decode())
        if path.startswith(f"commits/{HEAD}/statuses?"): return self.statuses
        raise AssertionError(path)

    def row(self, model=OPUS, **changes):
        r = dict(head_sha=HEAD, base_sha=BASE, target_sha=TARGET, author_model=ASTRA, author_effort="high",
                 pr_body_sha256=hashlib.sha256(BODY.encode()).hexdigest(), round=3,
                 findings=[], evidence_sha256=digest(20+len(self.records)))
        if model:
            r.update(reviewer_model=model, effort="high", verdict="APPROVE")
        self.records.append(dict(r, **changes))

    def render(self):
        self.comments = [dict(id=i, user=OWNER, created_at="2026-01-01T00:00:00Z", updated_at="2026-01-01T00:00:00Z",
                         body=rc.MARKER+"\n```json\n"+json.dumps(r)+"\n```") for i,r in enumerate(self.records, 1)]

    def grouped(self, fixed):
        pin = dict(reviewed=sha(3) if fixed else HEAD, candidate=HEAD, round=3, base=BASE,
                   digest=digest(80), opus="APPROVE", astra="FINDINGS" if fixed else "CLEAR")
        self.archive = dict(repository=REPO, quotaEvidence=digest(70), pulls={str(self.n):pin}, sources={})
        steps = []
        for n in ([1,2,3] if fixed else [3]):
            head = sha(n) if fixed else HEAD
            sources = dict(opus=digest(n*2), astra=digest(n*2+1))
            self.archive["sources"][str(n)] = sources
            args = dict(head_sha=head, round=n, evidence_sha256=pin["digest"])
            self.row(OPUS, review_id=sources["opus"], **args)
            self.row(ASTRA, review_id=sources["astra"], verdict=pin["astra"],
                     findings=["F"+str(n)] if fixed else [], **args)
            steps.append(dict(round=n, head_sha=head, base_sha=BASE, technical=len(self.records)-1,
                              supplementary=len(self.records)))
        summary = dict(repo=REPO, pull_number=self.n, mode="neon-quota-outage",
                       quota_evidence_sha256=digest(70), evidence_sha256=pin["digest"])
        if fixed:
            fixes = [dict(id="F"+str(i), finding="Dropped stock", test="pnpm test", correction="Preserve stock",
                          before="FAIL missing stock", after="PASS stock restored") for i in range(1,4)]
            for index, fix in enumerate(fixes):
                fix["proof"] = dict(
                    before=dict(test=fix["test"], head=sha(3), exit_code=1, result="FAIL",
                                evidence=digest(111 + index * 2)),
                    after=dict(test=fix["test"], head=HEAD, exit_code=0, result="PASS",
                               evidence=digest(112 + index * 2)))
            self.row(None, kind="builder_correction", verdict="BUILDER_FIXED", rounds=steps,
                     reviewed_parent=sha(3), fixes=fixes, checks="pnpm test", check_run_id=99, **summary)
        else:
            self.row(None, kind="grouped_review", verdict="RECORDED", technical=1, supplementary=2, **summary)
        self.render()

    def evaluate(self, env=ENV):
        with patch.object(rc, "archive", return_value=self.archive), patch.object(rc, "PRIOR", {24:(sha(1),sha(2))}):
            rc.consume(self, self.event, env)
        if not self.posts: return None
        [(path, row)] = self.posts
        assert path == "statuses/"+HEAD and row["context"] == "review-bound"
        return row["state"]


class OwnerRecords(unittest.TestCase):
    def test_original_archive(self):
        actual = (ROOT / rc.ARCHIVE).read_bytes()
        self.assertEqual(hashlib.sha256(actual).hexdigest(),
                         "8cb9422b8faa28a82f78ef21dab061bf17d09769e979d9b478d7f692e7113664")
        self.assertEqual(set(rc.archive()["pulls"]), {"24","25"})

    def test_ordinary_votes(self):
        for change in [None, dict(effort="low"), dict(reviewer_model=ASTRA), dict(author_effort="xhigh"),
                       dict(reviewer_model="gpt-6.2-astra"), dict(reviewer_model="gemini-4-neon-medium"),
                       dict(pr_body_sha256=digest(0)), dict(base_sha=TARGET), dict(target_sha=BASE),
                       dict(head_sha=BASE), dict(findings=["F"]), dict(evidence_sha256=digest(20))]:
            x=Fixture()
            x.row()
            x.row(NEON, **(change or {}))
            x.render()
            self.assertEqual(x.evaluate(), "success" if change is None else "failure", change)

    def test_missing_and_revoked(self):
        for last in [None, {}, "bad", dict(verdict="CHANGES"), dict(verdict="REVOKED",effort=None)]:
            x=Fixture()
            if last is not None:
                x.row()
                x.row(NEON)
                if isinstance(last,dict) and last: x.row(**last)
                else: x.records.append(last)
            x.render()
            self.assertEqual(x.evaluate(), "failure")

    def test_invalid_declarations_ambiguous_head_and_drift(self):
        for body in ["", BODY+"\nBuilt-by: "+ASTRA, BODY.replace("high","medium"),
                     BODY.replace(ASTRA,"codex"), BODY.replace(ASTRA,"gpt-6.2-astra"), BODY+" more"]:
            x=Fixture()
            x.pr["body"]=body
            x.row()
            x.row(NEON)
            x.render()
            self.assertEqual(x.evaluate(),"failure")
        for key in ["open","changed","tip"]:
            x=Fixture()
            x.row()
            x.row(NEON)
            x.render()
            setattr(x,key,{"open":[x.pr,x.pr],"changed":True,"tip":sha(9)}[key])
            self.assertEqual(x.evaluate(),"failure")

    def test_direct_and_fixed_with_pinned_sources(self):
        for fixed in (False,True):
            x=Fixture(24 if fixed else 25)
            x.grouped(fixed)
            self.assertEqual(x.evaluate(),"success")

    def test_untrusted_edited_deleted_duplicate_and_malformed(self):
        for fixed in (False,True):
            for change in ["edited","author","deleted","duplicate","malformed","repeat","app","later"]:
                x=Fixture(24 if fixed else 25)
                x.grouped(fixed)
                if change=="edited": x.comments[0]["updated_at"]="later"
                if change=="author": x.comments[0]["user"]=dict(OWNER,id=50)
                if change=="deleted": x.comments.pop(0)
                if change=="duplicate": x.comments.append(x.comments[0])
                if change=="malformed": x.comments[-1]["body"]=rc.MARKER+"\n{"
                if change=="repeat": x.comments[0]["body"]=x.comments[0]["body"].replace('{"head_sha"', '{"head_sha":"other","head_sha"')
                if change=="app": x.comments[0]["performed_via_github_app"]={"id":9}
                if change=="later": x.row(verdict="CHANGES"); x.render()
                self.assertEqual(x.evaluate(),"failure",change)

    def test_revocation_between_technical_and_supplementary(self):
        for fixed in (False,True):
            x=Fixture(24 if fixed else 25)
            x.grouped(fixed)
            x.records.insert(-2,dict(x.records[-3],verdict="CHANGES"))
            pair=x.records[-1]["rounds"][-1] if fixed else x.records[-1]
            pair["supplementary"]+=1
            x.render()
            self.assertEqual(x.evaluate(),"failure")

    def test_empty_archive_wrong_pin_policy_and_external(self):
        for fixed in (False,True):
            for change in ["empty","candidate","target","quota","model","source","identity","external","policy","result"]:
                x=Fixture(35 if change=="policy" else (24 if fixed else 25))
                x.grouped(fixed)
                pin=x.archive["pulls"][str(x.n)]
                if change=="empty": x.archive={}
                if change=="candidate": pin["candidate"]=BASE
                if change=="target": x.records[-1]["target_sha"]=BASE
                if change=="quota": x.records[-1]["quota_evidence_sha256"]=digest(22)
                if change=="model": x.records[0]["reviewer_model"]=ASTRA
                if change=="source": x.records[0]["review_id"]=digest(88)
                if change=="identity": x.records[-1]["author_effort"]="medium"
                if change=="external": x.pr["user"]=dict(OWNER,id=11)
                if change=="result": x.records[-2]["verdict"]="UNVERIFIED"
                x.render()
                self.assertEqual(x.evaluate(),"failure",change)

    def test_incomplete_correction_and_ci(self):
        for change in ["extra","equal","omit","history","source","invalid","round","parent","multiple",
                       "failure","wrongRepo","workflow","different","pr","event","path","missing"]:
            x=Fixture(24)
            x.grouped(True)
            final=x.records[-1]
            if change=="extra": final["fixes"].append(final["fixes"][0])
            if change=="equal": final["fixes"][0]["before"]=final["fixes"][0]["after"]
            if change=="omit": final["fixes"].pop()
            if change=="history": final["rounds"].pop()
            if change=="source": x.records[2]["review_id"]=digest(12)
            if change=="invalid": x.records[1]["verdict"]="UNVERIFIED"
            if change=="round": x.records[2]["round"]=3
            if change=="parent": x.commit["parents"]=[dict(sha=sha(2))]
            if change=="multiple": x.commit["parents"].append(dict(sha=BASE))
            if change=="failure": x.ci["conclusion"]="failure"
            if change=="wrongRepo": x.ci["head_repository"]=dict(full_name="other")
            if change=="workflow": x.ci["workflow_id"]=45
            if change=="different": x.ci["head_sha"]=BASE
            if change=="pr": x.ci["pull_requests"]=[]
            if change=="event": x.ci["event"]="push"
            if change=="path": x.ci["path"]="other"
            if change=="missing": final.pop("checks")
            x.render()
            self.assertEqual(x.evaluate(),"failure",change)

    def test_preflight_and_event_guards(self):
        x=Fixture()
        self.assertEqual(x.evaluate(),"failure")
        rc.preflight(x,12,PLAN)
        for change in ["locked","owner","startup","alias","external","target","missing"]:
            y=copy.deepcopy(x)
            plan=PLAN.copy()
            if change=="locked": y.pr["locked"]=True
            if change=="owner": y.owner=dict(OWNER,id=2)
            if change=="startup": y.run["conclusion"]="startup_failure"
            if change=="alias": plan[0]="codex@high"
            if change=="external": plan[0]="external"
            if change=="target": y.tip=sha(9)
            if change=="missing": y.statuses=[]
            with self.subTest(change=change), self.assertRaises(Blocked):
                rc.preflight(y,12,plan)
        x=Fixture()
        x.pr["state"]="closed"
        self.assertIsNone(x.evaluate())
        x=Fixture()
        x.event["workflow_run"]=dict(head_sha=HEAD,event="pull_request")
        self.assertEqual(x.evaluate(dict(ENV,GITHUB_EVENT_NAME="workflow_run")),"failure")

    def test_cannot_use_stale_fields_or_nonempty_unverified_findings(self):
        for change in ["after","evidence","target","before","null","medium","wrongAuthor","wrongBody"]:
            x=Fixture(24)
            x.grouped(True)
            if change=="after": x.records[-1]["fixes"][0]["after"]="UNVERIFIED"
            if change=="before": x.records[-1]["fixes"][0]["before"]=" "
            if change=="evidence": x.records[0]["evidence_sha256"]=digest(678)
            if change=="target": x.records[-1]["target_sha"]=HEAD
            if change=="null": x.records[-2]["findings"]=None
            if change=="medium": x.records[-2]["effort"]="medium"
            if change=="wrongAuthor": x.records[2]["author_model"]=OPUS
            if change=="wrongBody": x.records[1]["pr_body_sha256"]=digest(32)
            x.render()
            with self.subTest(change=change):
                self.assertEqual(x.evaluate(),"failure")

    def test_no_status_on_unrelated_run_and_no_legacy_dispatch(self):
        for event in ["repository_dispatch", "workflow_run"]:
            x=Fixture()
            x.event["workflow_run"]=dict(event="pull_request",head_sha=sha(999))
            self.assertIsNone(x.evaluate(dict(ENV,GITHUB_EVENT_NAME=event)))

    def test_no_authorization_via_current_policy_or_external_identity(self):
        x=Fixture(35)
        x.grouped(False)
        self.assertEqual(x.evaluate(),"failure")
        for body in ["external", "Built-by: external", ""]:
            x=Fixture()
            x.pr.update(body=body,user=dict(OWNER,id=9))
            x.row()
            x.row(NEON)
            x.render()
            self.assertEqual(x.evaluate(),"failure")

    def test_ordinary_approvals_on_non_default_target_and_low_effort_revocation(self):
        for revoke in (False,True):
            x=Fixture()
            x.pr["base"]["ref"]="playtest/a"
            x.row()
            x.row(NEON)
            if revoke: x.row(verdict="CHANGES",effort="low")
            x.render()
            self.assertEqual(x.evaluate(),"failure" if revoke else "success")

    def test_guard_binds_latest_evidence_even_when_both_states_are_missing_votes(self):
        x = Fixture()
        self.assertEqual(x.evaluate(), "failure")
        x.row()
        x.render()
        with self.assertRaises(Blocked):
            rc.preflight(x, 12, PLAN)

    def test_archived_records_are_bound_to_original_effort_and_target(self):
        for key, value in [("author_effort", "xhigh"), ("target_sha", BASE)]:
            x = Fixture(25)
            x.grouped(False)
            x.records[0][key] = value
            x.render()
            self.assertEqual(x.evaluate(), "failure", key)


class FinalCorrections(unittest.TestCase):
    @staticmethod
    def approved():
        x = Fixture()
        x.row()
        x.row(NEON)
        x.render()
        return x

    def test_deleted_revocation_stays_revoked_on_next_run(self):
        x = self.approved()
        x.row(verdict="REVOKED")
        x.render()
        self.assertEqual(x.evaluate(), "failure")
        x.posts.clear()
        x.comments.pop()
        x.event["workflow_run"] = dict(head_sha=HEAD, event="pull_request")
        self.assertEqual(x.evaluate(dict(ENV, GITHUB_EVENT_NAME="workflow_run")), "failure")

    def test_marker_removal_or_deletion_blocks_replay(self):
        for action in ("edited", "deleted"):
            with self.subTest(action=action):
                x = self.approved()
                x.row(verdict="CHANGES", effort=None)
                x.render()
                comment = x.comments.pop()
                if action == "edited":
                    x.event["changes"] = {"body": {"from": comment["body"]}}
                    comment = dict(comment, body="Updated text", updated_at="2026-01-02T00:00:00Z")
                    x.comments.append(comment)
                x.event.update(action=action, comment=comment)
                self.assertEqual(x.evaluate(), "failure")
                x.posts.clear()
                x.event = Fixture().event
                self.assertEqual(x.evaluate(), "failure")
                x.posts.clear()
                x.row()
                x.row(NEON)
                x.render()
                x.comments.pop(2)
                self.assertEqual(x.evaluate(), "success")

    def test_removed_objection_cannot_restore_archive(self):
        x = Fixture(25)
        x.grouped(False)
        x.row(verdict="CHANGES")
        x.render()
        self.assertEqual(x.evaluate(), "failure")
        x.posts.clear()
        x.comments.pop()
        self.assertEqual(x.evaluate(), "failure")

    def test_fresh_votes_replace_stale_body_and_target(self):
        for old in [dict(pr_body_sha256=digest(40)), dict(target_sha=sha(30)), dict(base_sha=sha(11))]:
            with self.subTest(old=old):
                x = Fixture()
                x.row(**old)
                x.row(NEON, **old)
                x.row()
                x.row(NEON)
                x.render()
                self.assertEqual(x.evaluate(), "success")
                x.run["conclusion"] = "success"
                self.assertEqual(rc.preflight(x, 12, PLAN), HEAD)

    def test_stale_votes_do_not_trap_preflight_or_restore_withdrawal(self):
        x = Fixture()
        x.row(target_sha=sha(99))
        x.render()
        self.assertEqual(x.evaluate(), "failure")
        self.assertEqual(rc.preflight(x, 12, PLAN), HEAD)
        x.posts.clear()
        x.row()
        x.row(NEON)
        x.row(verdict="CHANGES", target_sha=sha(99))
        x.render()
        self.assertEqual(x.evaluate(), "failure")

    def test_prose_or_passing_before_cannot_prove_regression(self):
        for before, after in [("seen", "changed"), ("PASS old", "PASS new"),
                              ("FAIL missing stock", "PASS missing stock"), ("FAIL", "PASS")]:
            with self.subTest(before=before):
                x = Fixture(24)
                x.grouped(True)
                x.records[-1]["fixes"][0].update(before=before, after=after)
                x.render()
                self.assertEqual(x.evaluate(), "failure")

    def test_bound_failure_then_pass_required_for_each_finding(self):
        for key, change in [("before", {"head": HEAD}), ("after", {"head": sha(3)}),
                            ("before", {"result": "PASS"}), ("before", {"exit_code": 0}),
                            ("after", {"exit_code": 1}), ("after", {"test": "other"}),
                            ("after", {"evidence": digest(111)}), ("before", {"evidence": "short"}),
                            ("after", None)]:
            with self.subTest(key=key, change=change):
                x = Fixture(24)
                x.grouped(True)
                proof = x.records[-1]["fixes"][0]["proof"]
                if change is None:
                    del proof[key]
                else:
                    proof[key].update(change)
                x.render()
                self.assertEqual(x.evaluate(), "failure")

    def test_push_signal_rechecks_main_and_stacked_targets(self):
        for branch in ("main", "playtest/a"):
            with self.subTest(branch=branch):
                x = self.approved()
                x.pr["base"]["ref"] = branch
                self.assertEqual(x.evaluate(), "success")
                x.posts.clear()
                x.tip = sha(40)
                if branch == "main":
                    x.default = x.tip
                env = dict(ENV, GITHUB_EVENT_NAME="workflow_run", GITHUB_SHA=x.default)
                x.event["workflow_run"] = dict(event="push", head_branch=branch, head_sha=x.tip)
                self.assertEqual(x.evaluate(env), "failure")
                x.posts.clear()
                x.event["workflow_run"]["head_branch"] = "unrelated"
                self.assertIsNone(x.evaluate(env))

    def test_target_notification_is_unprivileged(self):
        text = (ROOT / ".github/workflows/review-metadata.yml").read_text()
        self.assertIn("  push:", text)
        self.assertIn("permissions: {}", text)
        self.assertNotIn("checkout", text)
        self.assertNotIn("statuses: write", text)
        consumer = (ROOT / WORKFLOW).read_text()
        self.assertIn("github.event.workflow_run.event == 'push'", consumer)
        self.assertNotIn("pull_request_target", consumer)

    def test_multiple_open_heads_rechecked_once_per_target_push(self):
        x = Fixture()
        other = dict(x.pr, number=13, head=dict(sha=sha(30), repo=x.repo))
        x.open.extend([other, dict(other, number=14, base=dict(x.pr["base"], ref="elsewhere"))])
        x.event["workflow_run"] = dict(event="push", head_branch="main", head_sha=TARGET)

        def get(path, data=None):
            if path == "pulls/13":
                return other
            if path.startswith("issues/13/comments?") or path.startswith("commits/" + sha(30) + "/statuses?"):
                return []
            return x(path, data)

        rc.consume(get, x.event, dict(ENV, GITHUB_EVENT_NAME="workflow_run"))
        self.assertEqual([path for path, _ in x.posts], ["statuses/" + HEAD, "statuses/" + sha(30)])
        self.assertTrue(all(row["state"] == "failure" for _, row in x.posts))

    def test_unavailable_status_history_cannot_restore_approval(self):
        x = self.approved()

        def unavailable(path, data=None):
            if "/statuses?" in path:
                raise Blocked("Unavailable history")
            return x(path, data)

        rc.consume(unavailable, x.event, ENV)
        self.assertEqual(x.posts[0][1]["state"], "failure")
