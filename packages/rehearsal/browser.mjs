// Three simulated seats, one disposable world. Requires an installed Chromium.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { copyFileSync, mkdtempSync, readFileSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { recover } from "./dist/rehearsal/journal.js";
import { tmpdir } from "node:os";
import { join } from "node:path";

let save = join(mkdtempSync(join(tmpdir(), "first-cart-")), "shift.json");
const port = process.env.TEST_PORT ?? "3192";
const url = "http://127.0.0.1:" + port;
async function start(file = save) {
  const child = spawn(process.execPath, ["dist/rehearsal/server.js"], {
    env: { SHIFT_FILE: file, PORT: port },
    stdio: ["ignore", "pipe", "inherit"]
  });
  const [line] = await Promise.race([once(child.stdout, "data"), once(child, "exit").then(() => {
    throw Error("Test server exited before listening");
  })]);
  assert.match(String(line), /listening on 127\.0\.0\.1\s*$/);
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
  const local = await browser.newPage();
  await local.goto("http://localhost:" + port);
  assert.equal(local.url(), url + "/");
  await local.close();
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
  // A separate seat exceeds the frame limit. Healthy seats must still play and save.
  await builder.evaluate(() => new Promise((resolve, reject) => {
    const other = new WebSocket("ws://" + location.host + "/");
    other.onmessage = () => other.send("x".repeat(1025));
    other.onclose = () => resolve();
    other.onerror = () => reject(Error("Could not open extra seat"));
  }));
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
  // A peer's broadcast must not clear the explanation before the Courier sees it.
  const notice = courier.locator("#notice");
  assert.equal(await notice.textContent(), "Need 1 rope at the Workshop.");
  assert.equal(await maker.locator("#notice").textContent(), "");
  await act(courier, "Load 2 planks");
  assert.equal(await notice.textContent(), "");
  console.log("A local refusal survived a peer update and cleared on the next local action.");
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
  const backup = readFileSync(save + ".previous");
  mkdirSync(save + ".previous.tmp");
  await click(courier, "Deliver cart");
  await courier.getByText("Cannot save this turn. The load is unchanged.").waitFor();
  assert.deepEqual(readFileSync(save),original);
  assert.deepEqual(readFileSync(save + ".previous"),backup);
  for (const tab of tabs) assert.deepEqual(await counts(tab),loaded);
  renameSync(save + ".previous.tmp",save + ".blocked-backup");
  await act(courier, "Deliver cart");
  const delivered = await counts(courier);
  await stop(host);
  await courier.getByText("Rejoining…").waitFor();
  writeFileSync(save,"{");
  move = recover(save, save + ".rescued");
  assert.equal(move,4);
  assert.equal(readFileSync(save,"utf8"),"{");
  save += ".rescued";
  host = await start();
  await expectMove(move);
  assert.deepEqual(await counts(courier),loaded);
  await act(courier, "Deliver cart");
  assert.deepEqual(await counts(courier),delivered);
  await courier.evaluate(() => socket.send(JSON.stringify({role:"Courier",action:"unload",revision:4})));
  await courier.getByText("The load changed. Check the new counts.").waitFor();
  assert.deepEqual(await counts(courier),delivered);
  console.log("Recovered the previous mixed cart and rejected a duplicate delivery.");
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
  const councilMove = move;
  copyFileSync(save, save + ".repair");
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
  // A slower read, including a failed one, must never override a later selection.
  for (const order of ["first", "last", "error"]) {
    const result = await heirs.evaluate(async ({file,order}) => {
      function select() {
        let resolve, reject;
        const data = new Promise((yes,no) => { resolve=yes; reject=no; });
        const done = document.getElementById("import").onchange({
          target:{files:[{size:100,text:()=>data}]}
        });
        return {resolve, reject, done};
      }
      const a = select(), b = select();
      const old = JSON.stringify({...file, scenario:"port"});
      if (order === "first") { a.resolve(old); await a.done; }
      b.resolve(JSON.stringify(file));
      await b.done;
      if (order === "last") a.resolve(old);
      if (order === "error") a.reject(Error("Read interrupted"));
      await a.done;
      return [document.getElementById("inland").textContent,
        document.getElementById("history-note").textContent];
    }, {file:JSON.parse(content),order});
    assert.equal(result[0],"bridge · 6 of 6 stone · 1 trip");
    assert.match(result[1],/^Private replay/);
  }
  console.log("Latest fork selected in both read orders and after an older read failed.");
  await input.setInputFiles({ name:"fork.json", mimeType:"application/json", buffer:content });
  await heirs.getByText("bridge · 6 of 6 stone · 1 trip").waitFor();
  await input.setInputFiles({ name:"corrupt.json", mimeType:"application/json", buffer:Buffer.from("{") });
  await heirs.getByText(/Cannot open that fork/).waitFor();
  await heirs.getByText("bridge · 6 of 6 stone · 1 trip").waitFor();
  await click(heirs, "Test a mistaken tax claim");
  await heirs.getByText(/No tax exists.*footpath carries 3/).waitFor();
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
  assert.match(await third.locator("#need").innerText(), /Next order · 6 stone inland/);
  await stop(host);
  host = await start(save + ".repair");
  move = councilMove;
  await expectMove(move);
  await act(builder,"Reinforce the bridge");
  await act(builder,"Haul stone inland");
  await act(builder,"Send timber to the coast");
  await act(builder,"Send timber to the coast");
  await act(builder,"Fund the missing route");
  assert.match(await third.locator("#need").innerText(), /Next order · 6 stone to the coast/);
  await act(third,"Carry the next load");
  await heirs.getByText(/6 of 6 stone moved by port in 1 trip/).waitFor();
  console.log("Both first charters named the next destination and delivered six stone.");
  // An earlier save at the same address must not strand the current role.
  await stop(host);
  await builder.getByText("Rejoining…").waitFor();
  host = await start(save + ".fresh");
  await expectMove(0);
  await builder.getByRole("button", {name:"Load 4 timber", exact:true}).waitFor();
  await click(builder, "Builder");
  await click(builder, "Fit available pieces");
  await expectMove(1);
  console.log("Rejoined a fresh cart with working construction jobs.");
  // Same move number, different cart. Hold the first real frame on one seat.
  const fs = await import("node:fs");
  await stop(host);
  await courier.getByText("Rejoining…").waitFor();
  fs.writeFileSync(save + ".wood", '["timber"]');
  host = await start(save + ".wood");
  await expectMove(1);
  await click(courier, "Courier");
  assert.deepEqual((await counts(courier)).slice(-4), [4,0,0,0]);
  await courier.evaluate(() => {
    window.sends = 0;
    window.WebSocket = class extends WebSocket {
      set onmessage(receive) {
        super.onmessage = event => {
          if (!window.releaseFrame) window.releaseFrame = () => receive(event);
          else receive(event);
        };
      }
      send(data) { window.sends++; super.send(data); }
    };
  });
  await stop(host);
  await courier.getByText("Rejoining…").waitFor();
  fs.writeFileSync(save + ".stone", '["stone"]');
  host = await start(save + ".stone");
  await courier.waitForFunction(() => !!window.releaseFrame);
  const stale = courier.locator("#actions button").filter({hasText:"Deliver cart"});
  await stale.evaluate(button => button.click());
  assert.equal(await courier.evaluate(() => window.sends), 0);
  assert.equal(readFileSync(save + ".stone", "utf8"), '["stone"]');
  await courier.evaluate(() => window.releaseFrame());
  await expectMove(1);
  assert.deepEqual((await counts(courier)).slice(-4), [0,4,0,0]);
  await click(courier, "Deliver cart");
  await expectMove(2);
  assert.deepEqual((await counts(courier)).slice(-8), [0,8,4,2,0,0,0,0]);
  console.log("Delayed reconnect suppressed an unseen delivery. Fresh stone delivered once.");
} finally {
  if (host) await stop(host);
  await browser.close();
}
