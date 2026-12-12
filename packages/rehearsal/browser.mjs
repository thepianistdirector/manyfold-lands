// Three simulated seats, one disposable world. Requires an installed Chromium.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, readFileSync, mkdirSync, renameSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const save = join(mkdtempSync(join(tmpdir(), "first-cart-")), "shift.json");
const port = process.env.TEST_PORT ?? "3192";
const url = "http://127.0.0.1:" + port;
async function start() {
  const child = spawn(process.execPath, ["dist/rehearsal/server.js"], {
    env: { ...process.env, SHIFT_FILE: save, PORT: port, PREVIEW_ORIGIN: url },
    stdio: ["ignore", "pipe", "inherit"]
  });
  await Promise.race([once(child.stdout, "data"), once(child, "exit").then(() => {
    throw Error("Test server exited before listening");
  })]);
  return child;
}
async function stop(child) {
  if (child.exitCode === null && child.signalCode === null) {
    const end = once(child, "exit");
    child.kill();
    await end;
  }
}
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/usr/bin/chromium" });
let host;
try {
  host = await start();
  const tabs = [];
  const startTime = performance.now();
  const first = new Map();
  const click = (tab, name) => tab.getByRole("button", { name, exact:true }).click();
  const expectMove = n => Promise.all(tabs.map(p => p.getByText("Saved · Move " + n, { exact:true }).waitFor()));
  const counts = p => p.locator("#stores td").evaluateAll(cells => cells.map(c => Number(c.textContent)));
  for (const name of ["Builder", "Courier", "Fabricator"]) {
    const tab = await browser.newPage({ viewport: { width: 1120, height: 820 } });
    tab.on("pageerror", e => { throw e; });
    tab.setDefaultTimeout(5000);
    await tab.goto(url);
    await click(tab, name);
    tabs.push(tab);
  }
  const [builder, courier, maker] = tabs;
  let move = 0;
  async function act(p, name) {
    await click(p, name);
    await expectMove(++move);
    if(!first.has(p)) first.set(p, Math.round(performance.now()-startTime));
    const stock = await counts(p);
    for (const tab of tabs) assert.deepEqual(await counts(tab), stock);
  }
  await act(builder, "Fit available pieces");
  await builder.evaluate(() => socket.send(JSON.stringify({ role:"Builder", action:"fit", revision:0 })));
  await builder.getByText("The load changed. Check the new counts.").waitFor();
  await click(courier, "Load 1 rope");
  await courier.getByText("Need 1 rope at the Workshop.").waitFor();
  await act(maker, "Weave 2 rope");
  await act(courier, "Load 2 planks");
  await act(courier, "Load 1 rope");
  const loaded = await counts(courier);
  assert.deepEqual(loaded.slice(-4), [0,0,2,1]);
  await click(courier, "Load 4 timber");
  await courier.getByText("No room. Deliver the cart first.").waitFor();
  assert.deepEqual(await counts(courier), loaded);
  await stop(host);
  await courier.getByText("Rejoining…").waitFor();
  host = await start();
  await expectMove(4);
  assert.deepEqual(await counts(courier), loaded);
  const original = readFileSync(save);
  mkdirSync(save + ".tmp");
  await click(courier, "Deliver cart");
  await courier.getByText("Cannot save this turn. The load is unchanged.").waitFor();
  assert.deepEqual(readFileSync(save),original);
  for (const tab of tabs) assert.deepEqual(await counts(tab), loaded);
  renameSync(save + ".tmp",save + ".blocked");
  await act(courier, "Deliver cart");
  console.log("Failed save kept the full cart on all tabs. One retry delivered it.");
  await act(builder, "Fit available pieces");
  await builder.getByText("2 of 6 spans built").waitFor();
  assert.deepEqual(await counts(maker), [24,24,0,0,3,0,0,1,0,0,0,0,0,0,0,0]);
  console.log("Simulated clients: 3 tabs, stale replay rejected, 2 stock refusals, loaded restart, 2 spans, 1 spare rope.");
  console.log("Scripted first actions in ms from tab setup, Builder / Courier / Fabricator:",tabs.map(t => first.get(t)));
  if (process.env.CAPTURE) await courier.screenshot({ path: process.env.CAPTURE, fullPage:true });
  const repeat = async (n, ...names) => {
    for (let i=0;i<n;i++) for (const label of names) await act(courier, label);
  };
  await repeat(4,"Load 4 timber","Deliver cart");
  for (let i=0;i<7;i++) await act(maker,"Mill 2 planks");
  for (let i=0;i<3;i++) await act(maker,"Weave 2 rope");
  await repeat(2,"Load 4 stone","Deliver cart");
  await repeat(7,"Load 2 planks","Load 1 rope","Deliver cart");
  for (let i=0;i<4;i++) await act(builder,"Fit available pieces");
  await maker.getByText("Crossing open · 6 of 6").waitFor();
  await act(maker, "Save for a granary");
  await builder.reload();
  await builder.getByText(/next crew chose a granary/).waitFor();
  const journal = JSON.parse(readFileSync(save));
  assert.equal(journal.schemaVersion,1);
  assert.equal(journal.eventCounter,move);
  assert.equal(journal.moves.length,move);
  assert.deepEqual(await counts(builder),[8,16,0,0,2,0,0,0,0,0,0,0,0,0,0,0]);
  await builder.setViewportSize({width:390,height:844});
  assert(await builder.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  console.log("Simulated clients:",move,"saved moves, 6 spans, 10 timber, 16 stone, granary choice after reload.");
  await act(builder, "Build the port");
  await stop(host);
  host = await start();
  const heirs = await browser.newPage();
  heirs.setDefaultTimeout(5000);
  await heirs.goto(url);
  tabs.push(heirs);
  await expectMove(move);
  await heirs.getByText("A generation later · Port charter").waitFor();
  await act(heirs, "Haul stone inland");
  await maker.getByText(/3 of 6 stone/).waitFor();
  await act(heirs, "Haul stone inland");
  await act(heirs, "Send timber to the coast");
  await courier.getByText(/2 inland trips · 1 coastal trip$/).waitFor();
  assert.deepEqual(await counts(heirs), [0,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0]);
  console.log("Fresh simulated crew after restart: port, two ford trips, one coastal trip.");
  if (process.env.HEIRS_CAPTURE) await heirs.screenshot({ path: process.env.HEIRS_CAPTURE, fullPage:true });
  const before = readFileSync(save);
  const network = [];
  heirs.on("request", r => network.push(r.url()));
  await click(heirs, "Try the other charter");
  await click(heirs, "Replay inland trip");
  await heirs.getByText("bridge · 6 of 6 stone · 1 trip").waitFor();
  const download = heirs.waitForEvent("download");
  await click(heirs, "Resume file · JSON");
  const file = await download;
  const content = readFileSync(await file.path());
  assert.deepEqual(JSON.parse(content), {
    archive: { schema:"crossing/1", recorded:"port" }, scenario:"repair", moves:["inland"]
  });
  await click(heirs, "Undo local trip");
  await click(heirs, "Restart recorded charter");
  await click(heirs, "Replay inland trip");
  await heirs.getByText("ford · 3 of 6 stone · 1 trip").waitFor();
  const input = heirs.locator("#import");
  await input.setInputFiles({ name:"fork.json", mimeType:"application/json", buffer:content });
  await heirs.getByText("bridge · 6 of 6 stone · 1 trip").waitFor();
  await input.setInputFiles({ name:"corrupt.json", mimeType:"application/json", buffer:Buffer.from("{") });
  await heirs.getByText(/Cannot open that fork/).waitFor();
  await heirs.getByText("bridge · 6 of 6 stone · 1 trip").waitFor();
  await click(heirs, "Test a mistaken tax claim");
  await heirs.getByText(/No tax exists/).waitFor();
  assert(await heirs.locator("#accept").isDisabled());
  await heirs.locator("#edit summary").click();
  const editor = heirs.locator("#proposal");
  await editor.fill((await editor.inputValue()).replace('"tax"', '"capacity"'));
  await click(heirs, "Check this edit");
  await heirs.getByText(/Keep 1 earlier trip/).waitFor();
  await click(heirs, "Apply to my replay");
  await heirs.getByText(/footpath · 6 of 6 timber/).waitFor();
  await click(heirs, "Undo plan");
  await heirs.getByText(/footpath · 0 of 6 timber/).waitFor();
  await heirs.getByText(/bridge · 6 of 6 stone/).waitFor();
  await click(heirs, "Replay coastal trip");
  await click(heirs, "Check this edit");
  await heirs.getByText(/plan is stale/).waitFor();
  await click(heirs, "Plan locally");
  await click(heirs, "Apply to my replay");
  await heirs.getByText(/footpath · 6 of 6 timber/).waitFor();
  console.log("Simulated correction: tax rejected, edit previewed, undo preserved prior trip, stale edit refused.");
  await click(heirs,"Replay the pledge");
  await click(heirs,"Move stone in my replay");
  await heirs.getByText(/footpath · 3 of 6 stone/).waitFor();
  await click(heirs,"Replay the investment");
  await click(heirs,"Move stone in my replay");
  await heirs.getByText(/port · 6 of 6 stone/).waitFor();
  assert.deepEqual(readFileSync(save),before);
  assert.deepEqual(network,[]);
  await expectMove(move);
  console.log("Private fork: one bridge trip vs two by ford. Round trip, corrupt import and unchanged live save verified.");
  if (process.env.FORK_CAPTURE) await heirs.screenshot({ path:process.env.FORK_CAPTURE, fullPage:true });
  await act(heirs,"Fund the missing route");
  await stop(host);
  host=await start();
  const third=await browser.newPage();
  third.setDefaultTimeout(5000);
  await third.goto(url);
  tabs.push(third);
  await expectMove(move);
  await third.getByText("Third generation · bridge").waitFor();
  await act(third,"Carry the next load");
  await heirs.getByText(/6 of 6 stone moved by bridge in 1 trip/).waitFor();
  await third.getByRole("button",{name:"Carriers",exact:true}).click();
  assert.equal(await third.getByRole("button",{name:"Carry the next load"}).isDisabled(),true);
  await third.getByText("Shipment complete").waitFor();
  assert.equal((await counts(third))[1],4);
  console.log("After a second handoff, a fresh simulated crew crossed the reopened bridge in one trip.");
} finally {
  if (host) await stop(host);
  await browser.close();
}
