import { branch, compare, pack, progress, readFork, trip } from "/archive.js";
import { advise, review } from "/counsel.js";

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

function show(fork) {
  undo=undefined;
  byId("recover").disabled=true;
  invalidate();
  const delta = compare(fork.archive);
  const name = charter => charter === "port" ? "port" : "repaired bridge";
  byId("origin").textContent = "Record in this file · " + name(delta.recorded);
  byId("scenario").textContent = "Playing · " + name(fork.scenario);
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

byId("branch").onclick = () => {
  const archive = state.archive;
  show(branch(archive, compare(archive).alternate));
};
let latestImport = 0;
byId("import").onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  const ticket = ++latestImport;
  try {
    if (file.size > 4096) throw Error();
    const start = current;
    const data = await file.text();
    if (ticket !== latestImport) return;
    if (current !== start) throw Error();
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
    const link = document.createElement("a");
    link.download = filename;
    link.href = URL.createObjectURL(new Blob([content], { type:"text/plain;charset=utf-8" }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
}
