"""Verify owner-attested Manyfold Lands receipts from the trusted default branch."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
REPO = "thepianistdirector/manyfold-lands"
WORKFLOW = ".github/workflows/review-bound.yml"
REGISTRY = ".github/review-models.json"
FILES = (WORKFLOW, REGISTRY, "scripts/review_bound.py")
RUN_URL = f"https://github.com/{REPO}/actions/runs/"
ASTRA, OPUS, NEON = "gpt-6.3-astra", "claude-opus-5-5", "gemini-4-neon"
LEGACY = "gpt-6.2-astra"
FAMILIES = {ASTRA: "openai", OPUS: "anthropic", NEON: "google", NEON + "-high": "google"}


class Blocked(ValueError):
    pass


def require(condition, message="Invalid or incomplete evidence"):
    if not condition:
        raise Blocked(message)


def fields(obj, names):
    require(type(obj) is dict and set(obj) == set(names.split()), "Unexpected or missing fields")


def decode(text):
    def unique(pairs):
        require(len(dict(pairs)) == len(pairs), "Duplicate key")
        return dict(pairs)
    return json.loads(text, object_pairs_hook=unique)


def api(path, data=None):
    """Fixed repository, read-only except for a status on a verified head."""
    command = ["gh", "api", "--hostname", "github.com", f"repos/{REPO}" + ("/" + path if path else "")]
    if data is not None:
        require(re.fullmatch(r"statuses/[0-9a-f]{40}", path))
        command += ["--method", "POST", "--input", "-"]
    result = subprocess.run(command, input=json.dumps(data) if data else None,
                            capture_output=True, text=True, timeout=30)
    require(result.returncode == 0, "GitHub request failed for " + path.split("?")[0])
    return decode(result.stdout)


def packet(kind, subject, evidence):
    body = dict(kind=kind, subject=subject, evidence=evidence)
    raw = json.dumps(body, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()
    return dict(body, key=hashlib.sha256(raw).hexdigest())


def commit(value):
    require(type(value) is str and re.fullmatch("[a-f0-9]{40}", value) and int(value, 16))
    return value


def number(value):
    require(type(value) is int and value > 0)
    return value


def family(person, historical=False):
    fields(person, "model effort")
    name = person["model"]
    require(person["effort"] in ("high", "xhigh"), "Unsupported effort")
    if historical and name == LEGACY:
        return "openai"
    models = decode((ROOT / REGISTRY).read_text())["models"]
    require(name in FAMILIES and models.get(name) == FAMILIES[name], "Unsupported model or family")
    return models[name]


def common(get, base, head):
    if base == head:
        return commit(head)
    path = f"compare/{commit(base)}...{commit(head)}"
    return commit(get(path)["merge_base_commit"]["sha"])


def snapshot(get, pr, author, reviewers):
    require(type(reviewers) is list and len(reviewers) == 2)
    families = {family(author, historical=True), *(family(r) for r in reviewers)}
    require(families == {"openai", "anthropic", "google"}, "Two independent families required")
    item = get(f"pulls/{number(pr)}")
    require(item["number"] == pr and item["state"] == "open" and item["merged"] is False)
    require(all(item[k]["repo"]["full_name"] == REPO for k in ("head", "base")))
    head, base = commit(item["head"]["sha"]), commit(item["base"]["sha"])
    return dict(pr=pr, head=head, base=base, merge_base=common(get, base, head),
                target=item["base"]["ref"], author_id=number(item["user"]["id"]),
                author=author, reviewers=reviewers)


def verify_subject(get, s):
    fields(s, "pr head base merge_base target author_id author reviewers")
    number(s["author_id"])
    require(snapshot(get, s["pr"], s["author"], s["reviewers"]) == s,
            "Stale head, target, merge base or author")


def evidence_id(value, seen):
    require(type(value) is str and re.fullmatch("[a-f0-9]{64}", value)
            and int(value, 16) and value not in seen, "Missing or repeated evidence digest")
    seen.add(value)


def reviews(s, evidence):
    fields(evidence, "reviews")
    records = evidence["reviews"]
    require(type(records) is list and len(records) == 2)
    seen = set()
    for record, reviewer in zip(records, s["reviewers"], strict=True):
        fields(record, "model effort verdict head merge_base evidence")
        require(record == dict(reviewer, verdict="APPROVE", head=s["head"],
                               merge_base=s["merge_base"], evidence=record["evidence"]),
                "Independent approval missing on this exact revision")
        evidence_id(record["evidence"], seen)


def correction(get, s, evidence):
    """Three technical rounds are a separate terminal record, never two approvals."""
    fields(evidence, "rounds correction")
    rounds = evidence["rounds"]
    require(type(rounds) is list and len(rounds) == 3)
    seen, findings = set(), set()
    previous = None
    for index, row in enumerate(rounds, 1):
        fields(row, "round head base merge_base technical supplementary findings")
        require(number(row["round"]) == index)
        head, base = commit(row["head"]), commit(row["base"])
        require(common(get, base, head) == row["merge_base"])
        require(common(get, base, s["base"]) == base)
        if previous is not None:
            require(common(get, previous, head) == previous, "Unrelated review history")
        previous = head
        for role, name, outcomes in [
            ("technical", OPUS, ("CHANGES", "NEEDS_EVIDENCE", "APPROVE")),
            ("supplementary", ASTRA, ("FINDINGS", "CLEAR", "UNVERIFIED")),
        ]:
            record = row[role]
            fields(record, "model effort verdict evidence")
            require(record["model"] == name and record["effort"] == "high")
            require(record["verdict"] in outcomes)
            family(dict(model=name, effort="high"))
            evidence_id(record["evidence"], seen)
        ids = row["findings"]
        require(type(ids) is list and all(type(i) is str and re.fullmatch(r"[A-Za-z0-9._-]{1,64}", i)
                                          for i in ids))
        if row["technical"]["verdict"] == "CHANGES" or row["supplementary"]["verdict"] == "FINDINGS":
            require(ids, "Missing findings")
        findings.update(ids)

    fix = evidence["correction"]
    fields(fix, "builder addresses change head merge_base before after integration")
    require(fix["builder"] == s["author"] and family(fix["builder"]) == "openai")
    require(fix["head"] == s["head"] and fix["merge_base"] == s["merge_base"])
    require(previous != s["head"] and common(get, previous, s["head"]) == previous)
    require(findings and type(fix["addresses"]) is list and sorted(fix["addresses"]) == sorted(findings))
    evidence_id(fix["change"], seen)
    for key, head, result in [("before", previous, "FAIL"), ("after", s["head"], "PASS")]:
        test = fix[key]
        fields(test, "head test result evidence")
        require(test["head"] == head and test["result"] == result)
        require(type(test["test"]) is str and test["test"].strip() and test["test"] == fix["before"]["test"])
        evidence_id(test["evidence"], seen)
    integration = fix["integration"]
    fields(integration, "head base result evidence")
    require(integration["head"] == s["head"] and integration["base"] == s["base"])
    require(integration["result"] == "PASS")
    evidence_id(integration["evidence"], seen)


def default_branch(get):
    repo = get("")
    require(repo["full_name"] == REPO and repo["default_branch"] == "main")
    require(repo["owner"]["type"] == "User")
    return number(repo["owner"]["id"]), commit(get("commits/main")["sha"])


def validate(get, kind, s, data):
    if kind == "PREFLIGHT":
        fields(data, "")
        state, message = "pending", "Preflight received. Independent evidence pending."
    elif kind == "REVIEWS":
        reviews(s, data)
        state, message = "success", "Two independent owner-attested reviews verified."
    elif kind == "BUILDER_FIXED":
        correction(get, s, data)
        state, message = "pending", "BUILDER_FIXED recorded after three rounds. Independent sign-off pending."
    else:
        raise Blocked("Unsupported receipt type")
    return state, message


def consume(get, event, env):
    owner, trusted = default_branch(get)
    require(env["GITHUB_EVENT_NAME"] == "repository_dispatch" and event["action"] == "review-bound-v1")
    require(env["GITHUB_REPOSITORY"] == REPO and event["repository"]["full_name"] == REPO)
    require(env["GITHUB_REF"] == "refs/heads/main" and env["GITHUB_SHA"] == trusted)
    require(env["GITHUB_RUN_ATTEMPT"] == "1" and env["GITHUB_ACTOR_ID"] == str(owner))
    require(event["sender"]["type"] == "User" and number(event["sender"]["id"]) == owner,
            "Only the repository owner can attest evidence")
    payload = event["client_payload"]
    fields(payload, "kind subject evidence key")
    kind, s, data = payload["kind"], payload["subject"], payload["evidence"]
    require(payload == packet(kind, s, data), "Receipt digest mismatch")
    verify_subject(get, s)
    state, message = validate(get, kind, s, data)
    require(default_branch(get) == (owner, trusted))
    verify_subject(get, s)
    url = RUN_URL + str(number(int(env["GITHUB_RUN_ID"])))
    status = dict(context="review-bound", state=state, description=message, target_url=url)
    result = get("statuses/" + s["head"], status)
    require(all(result[k] == v for k, v in status.items()), "Unconfirmed status")
    return kind, s["head"], s["merge_base"], payload["key"], state


def preflight(get, s):
    readback(get, s, "PREFLIGHT", {})


def readback(get, s, kind, evidence):
    """Match a live status and owner dispatch to this exact receipt and default policy."""
    owner, default = default_branch(get)
    workflow = get("actions/workflows/review-bound.yml")
    require(workflow["state"] == "active" and workflow["path"] == WORKFLOW, "Consumer inactive")
    for name in FILES:
        blob = get(f"contents/{name}?ref={default}")
        require(base64.b64decode(blob["content"]) == (ROOT / name).read_bytes(),
                "Consumer or model registry differs from the default branch")
    verify_subject(get, s)
    state, _ = validate(get, kind, s, evidence)
    statuses = get(f"commits/{s['head']}/statuses?per_page=100")
    status = next((v for v in statuses if v["context"] == "review-bound"), None)
    require(status and status["state"] == state and status["creator"]["login"] == "github-actions[bot]",
            "No current owner receipt")
    url = status["target_url"]
    require(type(url) is str and re.fullmatch(re.escape(RUN_URL) + r"[1-9][0-9]*", url))
    run = get("actions/runs/" + url.removeprefix(RUN_URL))
    require(run["workflow_id"] == workflow["id"] and run["event"] == "repository_dispatch")
    require(run["head_sha"] == default and run["actor"]["id"] == owner and run["run_attempt"] == 1)
    require(run["conclusion"] == "success" and run["display_title"] ==
            "review-bound " + packet(kind, s, evidence)["key"], "No matching successful dispatch")
    require(default_branch(get) == (owner, default))
    verify_subject(get, s)


def identity(text):
    name, effort = text.split("@")
    return dict(model=name, effort=effort)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("consume")
    for name in ("prepare", "preflight", "verify"):
        sub = commands.add_parser(name)
        sub.add_argument("pr", type=int)
        sub.add_argument("author", type=identity)
        sub.add_argument("reviewers", nargs=2, type=identity)
        if name != "preflight":
            sub.add_argument("--receipt", type=Path, required=name == "verify")
    args = parser.parse_args()
    if args.command == "consume":
        print(*consume(api, decode(Path(os.environ["GITHUB_EVENT_PATH"]).read_text()), os.environ))
        return
    subject = snapshot(api, args.pr, args.author, args.reviewers)
    if args.command == "preflight":
        preflight(api, subject)
        print("Preflight verified", subject["head"], subject["merge_base"])
        return
    record = decode(args.receipt.read_text()) if args.receipt else dict(kind="PREFLIGHT", evidence={})
    fields(record, "kind evidence")
    if args.command == "verify":
        readback(api, subject, record["kind"], record["evidence"])
        print("Verified", record["kind"], subject["head"], subject["merge_base"])
        return
    validate(api, record["kind"], subject, record["evidence"])
    body = packet(record["kind"], subject, record["evidence"])
    print(json.dumps(dict(event_type="review-bound-v1", client_payload=body), indent=2))


if __name__ == "__main__":
    try:
        main()
    except Blocked as error:
        sys.exit("Blocked: " + str(error))
    except (OSError, ValueError, TypeError, KeyError, subprocess.SubprocessError):
        sys.exit("Blocked: invalid receipt or unavailable GitHub data")
