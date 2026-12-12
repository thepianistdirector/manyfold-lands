import { branch, compare, exact, pack, progress, readFork, replayCouncil, trip } from "../sim/src/archive.js";
import { advise, review } from "../sim/src/counsel.js";

const engine = document.currentScript.textContent;
const byId = id => document.getElementById(id);
const status = byId("history-note");

let current;
let undo;
const preview = byId("preview");
const proposal = byId("proposal");
const accept = byId("accept");
function invalidate() {
  accept.disabled=true;
  preview.textContent="Check this edit or request a fresh plan.";
}
proposal.oninput=invalidate;
byId("priority").onchange=invalidate;

function check() {
  invalidate();
  try {
    const plan = JSON.parse(proposal.value);
    const diff = review(current, plan);
    if (diff.priority !== byId("priority").value) throw Error("That plan has a different priority.");
    const arrival = n => n ? "trip "+n : "already supplied";
    preview.textContent = diff.explanation+" Keep "+diff.before.moves.length+(diff.before.moves.length===1?" earlier trip. Add ":" earlier trips. Add ")+
      plan.steps.join(" → ")+". Inland arrival · "+arrival(diff.arrival.inland)+
      ". Coastal arrival · "+arrival(diff.arrival.coast)+".";
    accept.disabled=false;
    return diff;
  } catch(e) {
    preview.textContent=e instanceof SyntaxError ? "Check the plan JSON." : e.message;
  }
}
function suggest(wrong) {
  try {
    const plan=advise(current,byId("priority").value);
    if (wrong) plan.cause="tax";
    proposal.value=JSON.stringify(plan,null,2);
    check();
  } catch(e) {
    invalidate();
    preview.textContent=e.message;
  }
}
byId("suggest").onclick=()=>suggest(false);
byId("wrong").onclick=()=>suggest(true);
byId("check").onclick=check;
accept.onclick=()=>{
  const diff=check();
  if (!diff) return;
  show(diff.after);
  undo=diff.before;
  byId("recover").disabled=false;
  preview.textContent="Applied to this replay only. Undo restores your earlier trips.";
};
byId("recover").onclick=()=>{ if (undo) show(undo); };

let later;
function inherit(decision, trips) {
  later = replayCouncil(current, decision, trips);
  const label = decision === "extend" ? "Route funded" : "Pledge kept";
  byId("haul").textContent = label+" · "+later.route+" · "+later.stone+" of 6 stone · "+
    trips+" of "+later.required+(later.required===1?" trip":" trips");
  byId("carry").disabled = !later.remaining;
}
byId("extend").onclick = () => inherit("extend",0);
byId("reserve").onclick = () => inherit("reserve",0);
byId("carry").onclick = () => inherit(later.decision,later.trips+1);

function show(fork) {
  later = undefined;
  byId("haul").textContent = "";
  byId("carry").disabled = true;
  byId("later").hidden = progress(fork,"inland").left > 0 || progress(fork,"coast").left > 0;
  undo=undefined;
  byId("recover").disabled=true;
  invalidate();
  const delta = compare(fork.archive);
  const name = charter => charter === "port" ? "port" : "repaired bridge";
  byId("origin").textContent = "Record in this file · " + name(delta.recorded);
  byId("scenario").textContent = "Playing · " + name(fork.scenario);
  byId("segments").replaceChildren(...Array.from({length:6},(_,i)=>{
    const span=document.createElement("span");
    if(fork.scenario==="port" && (i===2||i===3)) span.className="closed";
    return span;
  }));
  for (const to of ["inland", "coast"]) {
    const p = progress(fork, to);
    byId(to).textContent = p.name + " · " + p.delivered + " of 6 " + p.material + " · " + p.trips + (p.trips === 1 ? " trip" : " trips");
    byId("send-" + to).disabled = p.left === 0;
    byId("send-" + to).onclick = () => show(trip(current, to));
  }
  byId("recorded").onclick = () => show(branch(current.archive, delta.recorded));
  byId("alternate").onclick = () => show(branch(current.archive, delta.alternate));
  byId("back").disabled = !fork.moves.length;
  byId("back").onclick = () => show(readFork({ ...current, moves: current.moves.slice(0,-1) }));
  byId("playback").hidden = false;
  current = fork;
  status.textContent = "Private replay. No move here goes to the shared town.";
}

let latestImport = 0;
byId("import").onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  const ticket = ++latestImport;
  try {
    if (file.size > 4096) throw Error();
    const start = current, priorCouncil = later;
    const data = await file.text();
    if (ticket !== latestImport) return;
    if (current !== start || later !== priorCouncil) throw Error();
    show(readFork(JSON.parse(data)));
  } catch {
    if (ticket !== latestImport) return;
    status.textContent = "Cannot open that fork. The current replay is unchanged.";
  }
  event.target.value = "";
};
for (const choice of ["chronicle","routes","fork"]) {
  byId("save-" + choice).onclick = () => {
    const [[filename, content]] = Object.entries(pack(current, [choice]));
    save(filename,content,"text/plain");
  };
}

function save(filename,content,type) {
    const link = document.createElement("a");
    link.download = filename;
    link.href = URL.createObjectURL(new Blob([content], { type:type+";charset=utf-8" }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

byId("book").onclick = () => {
  // Only the strictly typed, rebuilt replay crosses the data boundary.
  const data = JSON.stringify({
    fork: readFork(current),
    later: later && { decision: later.decision, trips: later.trips }
  }).replaceAll("<", "\\u003c");
  const close = "<" + "/script>";
  const book = [
    '<!doctype html><html lang="en"><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">',
    '<title>Riverside · Playable chronicle</title>', REPLAY_STYLE,
    '<main><small>Manyfold Lands · Offline chronicle</small><h1>Who gets the last cart?</h1>',
    '<p>The river rose. One crew had four timber to fund the bridge or the port. You inherit the route. Can you supply both banks in three trips?</p>',
    REPLAY_SHELL,
    '<footer>Editable scenario · Rules v1 · AGPL-3.0 · github.com/thepianistdirector/manyfold-lands</footer></main>',
    '<script type="application/json" id="public-fork">', data, close,
    '<script>', engine, close, '</html>'
  ];
  save("riverside.html",book.join(""),"text/html");
};

if (byId("public-fork")) {
  byId("branch").remove();
  byId("prompt").textContent="Try the other charter, or continue the trips in this copy. Changes stay here until you download a new copy.";
  try {
    const book = JSON.parse(byId("public-fork").textContent);
    const hasCouncil = Object.hasOwn(book,"later");
    exact(book, hasCouncil ? ["fork","later"] : ["fork"]);
    const fork = readFork(book.fork);
    if (hasCouncil) {
      exact(book.later, ["decision","trips"]);
      // Check the complete shipment before replacing anything on screen.
      replayCouncil(fork, book.later.decision, book.later.trips);
    }
    show(fork);
    if (hasCouncil) inherit(book.later.decision,book.later.trips);
  } catch {
    status.textContent = "Cannot read this copy. Open a valid fork.json to continue.";
  }
} else byId("branch").onclick = () => {
  const archive = state.archive;
  show(branch(archive, compare(archive).alternate));
};
