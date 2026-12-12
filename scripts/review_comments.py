"""Owner comment policy for the default branch. Inspired by Build Commons BC-Q73."""
import base64
import hashlib
import json
import subprocess
import re
from urllib.parse import quote

from review_bound import (ASTRA, NEON, OPUS, REPO, ROOT, WORKFLOW, FILES, RUN_URL,
                          commit, common, correction, decode, default_branch, evidence_id,
                          family, identity, number, require)

ARCHIVE = ".github/grouped-reviews.json"
MARKER = "<!-- review-bound v1 -->"
MISSING = "Need two independent cross-family approvals"
POLICY_FILES = (*FILES, ARCHIVE, "scripts/review_comments.py", ".github/workflows/review-metadata.yml")
# Earlier technical rounds in the verified campaign. The last round is in the archive.
PRIOR = {24: ("77dc13a748a11ad4e8096c34a7d52e38bb22e2de",
              "6a5527e799d38f45de1c4f781c72e4ed63986b6b")}


def archive():
    return decode((ROOT / ARCHIVE).read_text())


def sha256(text):
    return hashlib.sha256(text.encode()).hexdigest()


def pages(get, path):
    page = 1
    while True:
        items = get(f"{path}&per_page=100&page={page}")
        require(type(items) is list)
        yield from items
        if len(items) < 100:
            break
        page += 1


def records(get, pr, owner):
    rows = {}
    for item in pages(get, f"issues/{pr}/comments?sort=created"):
        if item["user"]["id"] != owner["id"]:
            continue
        body = item["body"].lstrip()
        if not body.startswith(MARKER):
            continue
        key = number(item["id"])
        require(item["user"]["login"].casefold() == owner["login"].casefold()
                and item["user"]["type"] == "User" and not item.get("performed_via_github_app"))
        require(key not in rows and item["created_at"] and item["created_at"] == item["updated_at"])
        match = re.fullmatch(r"\s*```json\s*(\{.*\})\s*```\s*", body[len(MARKER):], re.S)
        require(match, "Malformed owner record")
        row = decode(match[1])
        require(type(row) is dict and row)
        rows[key] = row
    return dict(sorted(rows.items()))


def role(model, effort):
    require(model in (ASTRA, OPUS, NEON), "Unsupported current model")
    return family(dict(model=model, effort=effort))


def binding(get, pr):
    number(pr["user"]["id"])
    require(pr["head"]["repo"]["full_name"] == pr["base"]["repo"]["full_name"] == REPO)
    body = pr["body"] or ""

    def field(name):
        values = [line.split(":", 1)[1].strip() for line in body.splitlines()
                  if line.startswith(name + ":")]
        require(len(values) == 1, "Missing or ambiguous model declaration")
        return values[0]

    model, effort = field("Built-by"), field("Built-by-effort")
    role(model, effort)
    target = commit(get("branches/" + quote(pr["base"]["ref"], safe=""))["commit"]["sha"])
    head = commit(pr["head"]["sha"])
    return dict(head_sha=head, target_sha=target, base_sha=common(get, target, head),
                author_model=model, author_effort=effort, pr_body_sha256=sha256(body.strip()))


def matches(row, expected):
    return all(row.get(key) == value for key, value in expected.items())


def findings(row):
    ids = row["findings"]
    require(type(ids) is list and all(type(i) is str and i.strip() for i in ids))
    require(len(set(ids)) == len(ids))
    if row["verdict"] in ("APPROVE", "CLEAR"):
        require(not ids)
    else:
        require(ids)
    return set(ids)


def check_fixes(fixes, needed):
    require(type(fixes) is list and fixes and needed)
    for fix in fixes:
        require(fix["id"] in needed)
        needed.remove(fix["id"])
        for key in ("finding", "correction", "test", "before", "after"):
            require(type(fix[key]) is str and fix[key].strip())
        before, after = fix["before"].strip(), fix["after"].strip()
        require(before != after and all(value.upper() not in ("UNVERIFIED", "UNKNOWN", "N/A", "PENDING")
                                        for value in (before, after)))
        require(not after.upper().startswith(("FAIL", "UNVERIFIED", "ERROR")))
    require(not needed, "Unresolved findings")


def check_ci(get, pr, head, record, parent):
    require(parent == record["reviewed_parent"] and parent != head)
    candidate = get("commits/" + head)
    require(candidate["sha"] == head and [p["sha"] for p in candidate["parents"]] == [parent])
    require(type(record["checks"]) is str and record["checks"].strip())
    run_id = number(record["check_run_id"])
    run = get(f"actions/runs/{run_id}")
    workflow = get("actions/workflows/ci.yml")
    require(workflow["path"] == ".github/workflows/ci.yml")
    require(matches(run, dict(id=run_id, event="pull_request", workflow_id=number(workflow["id"]),
                              path=workflow["path"], head_sha=head, status="completed", conclusion="success")))
    require(run["repository"]["full_name"] == run["head_repository"]["full_name"] == REPO)
    require(any(p["number"] == pr for p in run["pull_requests"]))


def historical(get, pr, bound, rows):
    data = archive()
    require(pr in (24, 25) and data["repository"] == REPO and bound["author_model"] == ASTRA)
    pin = data["pulls"][str(pr)]
    summary = list(rows.values())[-1]
    require(number(summary["pull_number"]) == pr and number(summary["round"]) == 3)
    fixed = pr == 24
    require(matches(summary, bound) and "reviewer_model" not in summary)
    require(matches(summary, dict(repo=REPO, pull_number=pr, mode="neon-quota-outage",
                                  round=3, evidence_sha256=pin["digest"],
                                  quota_evidence_sha256=data["quotaEvidence"],
                                  kind="builder_correction" if fixed else "grouped_review",
                                  verdict="BUILDER_FIXED" if fixed else "RECORDED")))
    require(pin["candidate"] == bound["head_sha"] and pin["base"] == bound["base_sha"]
            and pin["round"] == 3 and pin["opus"] == "APPROVE")
    seen, needed, references = set(), set(), []
    for value in (pin["digest"], data["quotaEvidence"]):
        evidence_id(value, seen)
    steps = summary["rounds"] if fixed else [summary]
    expected = (*PRIOR.get(pr, ()), pin["reviewed"])
    require(type(steps) is list and len(steps) == len(expected))
    prior = None
    for i, (step, head) in enumerate(zip(steps, expected, strict=True)):
        n = i + 1 if fixed else 3
        require(number(step["round"]) == n and step["head_sha"] == head)
        require(step["base_sha"] == pin["base"] == common(get, bound["target_sha"], head))
        if prior:
            require(common(get, prior, head) == prior)
        prior = head
        body = None
        for key, model, source in (("technical", OPUS, "opus"), ("supplementary", ASTRA, "astra")):
            ref = number(step[key])
            references.append(ref)
            row = rows[ref]
            require(row["reviewer_model"] == model and row["effort"] == "high")
            role(model, row["effort"])
            evidence_id(row["review_id"], seen)
            if "evidence_sha256" in row:
                require(row["evidence_sha256"] == pin["digest"])
            require(row["review_id"] == data["sources"][str(n)][source])
            require(row["author_model"] == ASTRA and row["author_effort"] == bound["author_effort"])
            require(number(row["round"]) == n and row["head_sha"] == head and row["base_sha"] == pin["base"])
            evidence_id(row["pr_body_sha256"], set())
            if body is not None:
                require(body == row["pr_body_sha256"])
            body = row["pr_body_sha256"]
            if not fixed:
                require(row.get("target_sha", bound["target_sha"]) == bound["target_sha"])
                require(matches(row, {k: v for k, v in bound.items() if k != "target_sha"})
                        and row["evidence_sha256"] == pin["digest"])
            # All three archived #24 pairs are APPROVE / FINDINGS.
            expected_verdict = "APPROVE" if source == "opus" else ("FINDINGS" if fixed else "CLEAR")
            require(row["verdict"] == expected_verdict)
            if n == 3:
                require(row["verdict"] == pin[source])
            needed.update(findings(row))
    # Never select around an intervening objection, even on the reviewed parent.
    require(list(rows) == references + [max(rows)], "Replaced or revoked evidence")
    if fixed:
        check_fixes(summary["fixes"], needed)
        check_ci(get, pr, pin["candidate"], summary, prior)
        return "BUILDER_FIXED verified on pinned parent and CI"
    require(pin["reviewed"] == pin["candidate"] and not needed)
    return "Pinned independent Opus approval with supplemental Astra CLEAR"


def decision(get, pr, bound, rows, owner_id):
    last = list(rows.values())[-1] if rows else {}
    if last.get("mode") == "neon-quota-outage":
        require(number(pr["user"]["id"]) == owner_id and pr["base"]["ref"] == "main")
        return historical(get, pr["number"], bound, rows)
    votes = {}
    author = role(bound["author_model"], bound["author_effort"])
    for row in rows.values():
        # A broken or unattributed owner record must not leave older votes alive.
        if commit(row["head_sha"]) != bound["head_sha"]:
            continue
        if row.get("verdict") == "BUILDER_FIXED":
            require(matches(row, bound) and "reviewer_model" not in row)
            subject = dict(head=bound["head_sha"], base=bound["target_sha"], merge_base=bound["base_sha"],
                           author=dict(model=bound["author_model"], effort=bound["author_effort"]))
            correction(get, subject, row["evidence"])
            votes.clear()
            continue
        model = row.get("reviewer_model")
        if model not in (ASTRA, OPUS, NEON):
            votes.clear()
            continue
        provider = role(model, "high")
        votes.pop(provider, None)
        if row.get("verdict") != "APPROVE" or provider == author:
            continue
        require(matches(row, bound) and number(row["round"]) <= 3)
        role(model, row["effort"])
        require(row.get("findings", []) == [] and "mode" not in row)
        evidence_id(row["evidence_sha256"], set(votes.values()))
        votes[provider] = row["evidence_sha256"]
    return "Two independent approvals" if len(votes) == 2 else None


def open_pr(get, n):
    pr = get(f"pulls/{number(n)}")
    require(pr["number"] == n)
    return pr if pr["state"] == "open" and pr["merged"] is False else None


def live_heads(get, head):
    return [p["number"] for p in pages(get, "pulls?state=open") if p["head"]["sha"] == head]


def fingerprint(pr, bound, rows):
    keys = [pr["number"], pr["user"]["id"], pr["body"], pr["base"]["ref"], bound, rows]
    return sha256(json.dumps(keys, sort_keys=True))[:32]


def consume(get, event, env):
    require(env["GITHUB_REPOSITORY"] == event["repository"]["full_name"] == REPO)
    require(env["GITHUB_REF"] == "refs/heads/main" and env["GITHUB_RUN_ATTEMPT"] == "1")
    trusted = commit(env["GITHUB_SHA"])
    owner = event["repository"]["owner"]
    require(owner["login"].casefold() == REPO.split("/")[0] and owner["type"] == "User")
    trigger = None
    if env["GITHUB_EVENT_NAME"] == "issue_comment":
        if "pull_request" not in event["issue"]:
            return
        n = number(event["issue"]["number"])
    elif env["GITHUB_EVENT_NAME"] == "workflow_run":
        run = event["workflow_run"]
        if run["event"] != "pull_request":
            return
        trigger = commit(run["head_sha"])
        matches_head = live_heads(get, trigger)
        if not matches_head:
            return
        n = matches_head[0]
    else:
        return
    pr = open_pr(get, n)
    if not pr or (trigger and trigger != pr["head"]["sha"]):
        return
    head = commit(pr["head"]["sha"])
    state, description = "failure", "Could not verify owner records or live revision"
    try:
        require(default_branch(get) == (number(owner["id"]), trusted))
        bound = binding(get, pr)
        rows = records(get, n, owner)
        result = decision(get, pr, bound, rows, owner["id"])
        require(live_heads(get, head) == [n] and records(get, n, owner) == rows)
        require(default_branch(get) == (owner["id"], trusted))
        require(binding(get, pr) == bound)
        if pr["base"]["ref"] == "main":
            require(bound["target_sha"] == trusted)
        state = "success" if result else "failure"
        description = (result or MISSING) + " " + fingerprint(pr, bound, rows)
    except (KeyError, ValueError, TypeError, AttributeError, IndexError, OSError, subprocess.SubprocessError):
        pass
    current = open_pr(get, n)
    if not current or current["head"]["sha"] != head:
        return
    if (current["body"] != pr["body"] or current["user"]["id"] != pr["user"]["id"]
            or current["base"]["ref"] != pr["base"]["ref"]):
        state, description = "failure", "Pull request changed during verification"
    status = dict(context="review-bound", state=state, description=description,
                  target_url=RUN_URL + str(number(int(env["GITHUB_RUN_ID"]))))
    require(matches(get("statuses/" + head, status), status), "Unconfirmed status")
    return state


def preflight(get, n, roles):
    owner, tip = default_branch(get)
    consumer = get("actions/workflows/review-bound.yml")
    require(consumer["path"] == WORKFLOW and consumer["state"] == "active", "Consumer inactive")
    for path in POLICY_FILES:
        live = get(f"contents/{path}?ref={tip}")
        require(base64.b64decode(live["content"]) == (ROOT / path).read_bytes(), "Policy differs from main")
    pr = open_pr(get, n)
    require(pr and not pr["locked"] and len(roles) == 3)
    bound = binding(get, pr)
    require(all(type(s) is str and s.count("@") == 1 for s in roles), "Expected exact model@effort")
    people = [identity(s) for s in roles]
    require(people[0] == dict(model=bound["author_model"], effort=bound["author_effort"]))
    require(len({role(**person) for person in people}) == 3)
    require(get("/user")["id"] == owner and get("")["permissions"]["push"] is True)
    rows = records(get, n, get("")["owner"])
    head = bound["head_sha"]
    require(live_heads(get, head) == [n])
    expected = decision(get, pr, bound, rows, owner)
    status = next((r for r in get(f"commits/{head}/statuses?per_page=100")
                   if r["context"] == "review-bound"), None)
    require(status and status["creator"]["login"] == "github-actions[bot]", "Missing consumer status")
    require(status["state"] == ("success" if expected else "failure"))
    require(status["description"] == (expected or MISSING) + " " + fingerprint(pr, bound, rows))
    url = status["target_url"]
    require(type(url) is str and re.fullmatch(re.escape(RUN_URL) + r"[1-9][0-9]*", url))
    run = get("actions/runs/" + url.removeprefix(RUN_URL))
    require(run["workflow_id"] == consumer["id"] and run["path"] == WORKFLOW and run["head_sha"] == tip)
    require(run["event"] in ("workflow_run", "issue_comment") and run["status"] == "completed")
    require(run["conclusion"] == status["state"] and run["run_attempt"] == 1)
    current = open_pr(get, n)
    require(current and not current["locked"] and default_branch(get) == (owner, tip))
    require(fingerprint(current, binding(get, current), rows) == fingerprint(pr, bound, rows))
    require(rows == records(get, n, get("")["owner"]))
    return head
