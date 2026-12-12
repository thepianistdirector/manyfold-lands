// Run after build with the same Chromium configuration as browser.mjs.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { chromium } from "playwright-core";

const dir=mkdtempSync(join(tmpdir(),"river-book-"));
const url=join(dir,"crossing.html");
const port=process.env.TEST_PORT ?? "3193";
const browser=await chromium.launch({ executablePath:process.env.CHROMIUM ?? "/usr/bin/chromium" });
const child=spawn(process.execPath,["dist/rehearsal/server.js","--council"],{
  env:{ PORT:port, SHIFT_FILE:join(dir,"local.json") },
  stdio:["ignore","pipe","inherit"]
});
const click=(page,name)=>page.getByRole("button",{name,exact:true}).click();
try {
  await Promise.race([once(child.stdout,"data"),once(child,"exit").then(()=>{throw Error("No host");})]);
  const page=await browser.newPage();
  page.setDefaultTimeout(4000);
  await page.goto("http://127.0.0.1:"+port);
  await click(page,"Build the port");
  await click(page,"Try the other charter");
  await click(page,"Replay coastal trip");
  await page.locator("#edit summary").click();
  await page.locator("#proposal").fill("PRIVATE_EDITOR_SENTINEL");
  const [download]=await Promise.all([page.waitForEvent("download"), click(page,"Playable copy · HTML")]);
  await download.saveAs(url);
  await page.close();
  const html=readFileSync(url,"utf8");
  assert.doesNotMatch(html,/PRIVATE_EDITOR_SENTINEL|WebSocket|West Yard|shift-v1|granary/);
  const stopped=once(child,"exit");
  child.kill();
  await stopped;

  const ctx=await browser.newContext({offline:true,viewport:{width:390,height:844}});
  const reader=await ctx.newPage();
  reader.setDefaultTimeout(4000);
  reader.on("pageerror", e=>{throw e;});
  const requests=[];
  reader.on("request",r=>requests.push(r.url()));
  const fork = {archive:{schema:"crossing/1",recorded:"port"},scenario:"repair",moves:["coast"]};
  async function recoverCopy(damaged) {
    const seat = await ctx.newPage();
    seat.setDefaultTimeout(4000);
    seat.on("request",r=>requests.push(r.url()));
    seat.on("pageerror",e=>{throw e;});
    await seat.setContent(damaged);
    await seat.getByText(/Cannot read this copy/).waitFor();
    await seat.locator("#import").setInputFiles({
      name:"fork.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(fork))
    });
    await seat.getByText(/footpath · 3 of 6 timber/).waitFor();
    const [saved] = await Promise.all([seat.waitForEvent("download"),click(seat,"Resume file · JSON")]);
    assert.deepEqual(JSON.parse(readFileSync(await saved.path(),"utf8")),fork);
    await seat.close();
  }
  const replaceRecord=data=>html.replace(/(id="public-fork">)[^<]+/,(_,prefix)=>prefix+data);
  await recoverCopy(replaceRecord("{"));
  await reader.setContent(html);
  await reader.getByText(/footpath · 3 of 6 timber/).waitFor();
  await click(reader,"Restart alternate charter");
  await reader.getByText(/footpath · 0 of 6 timber/).waitFor();
  await click(reader,"Restart recorded charter");
  await click(reader,"Replay inland trip");
  await reader.getByText(/ford · 3 of 6 stone/).waitFor();
  await click(reader,"Plan locally");
  await click(reader,"Apply to my replay");
  await click(reader,"Undo plan");
  await reader.getByText(/ford · 3 of 6 stone/).waitFor();
  await click(reader,"Plan locally");
  await click(reader,"Apply to my replay");
  // Start a slow import before the player makes the second decision.
  await reader.evaluate(() => {
    const input = document.getElementById("import");
    window.pendingImport = input.onchange({target:{files:[{
      size:100, text:()=>new Promise(resolve=>{window.finishRead=resolve;})
    }]}});
  });
  await click(reader,"Replay the pledge");
  await click(reader,"Move stone in my replay");
  await reader.getByText(/ford · 3 of 6 stone/).waitFor();
  await reader.evaluate(async data => {
    window.finishRead(data);
    await window.pendingImport;
  }, JSON.stringify(fork));
  assert.match(await reader.locator("#haul").innerText(), /Pledge kept · ford · 3 of 6 stone/);
  const [copy]=await Promise.all([reader.waitForEvent("download"), click(reader,"Playable copy · HTML")]);
  const heir=await ctx.newPage();
  heir.setDefaultTimeout(4000);
  heir.on("request",r=>requests.push(r.url()));
  await heir.setContent(readFileSync(await copy.path(),"utf8"));
  await heir.getByText(/ford · 3 of 6 stone/).waitFor();
  await click(heir,"Move stone in my replay");
  await heir.getByText(/Pledge kept · ford · 6 of 6 stone/).waitFor();
  assert(await heir.getByRole("button",{name:"Move stone in my replay"}).isDisabled());
  await click(heir,"Replay the investment");
  await click(heir,"Move stone in my replay");
  await heir.getByText(/Route funded · bridge · 6 of 6 stone/).waitFor();
  await click(heir,"Undo local trip");
  assert(await heir.locator("#later").isHidden());
  const completed = {...fork, moves:["inland","coast","coast"]};
  for (const data of [
    {fork, later:{decision:"reserve",trips:1}},
    {fork:completed, later:{decision:"reserve",trips:9}},
    {fork:completed, later:{decision:"reserve",trips:1,hidden:true}}
  ]) await recoverCopy(replaceRecord(JSON.stringify(data)));
  assert.deepEqual(requests,[]);
  assert.ok(await reader.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if (process.env.OFFLINE_CAPTURE) await reader.screenshot({path:process.env.OFFLINE_CAPTURE,fullPage:true});
  console.log("Host stopped. Offline Chromium reversed advice, passed a half-finished shipment to another tab and tried both decisions. No network requests.");
} finally {
  if (child.exitCode===null && child.signalCode===null) child.kill();
  await browser.close();
}
