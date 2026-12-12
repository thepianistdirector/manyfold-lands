import { once } from "node:events";
import { it, expect } from "vitest";
import { invoke, operations } from "./operations.js";
import { rpc } from "./rpc.js";

const archive = { schema:"crossing/1", recorded:"port" };
const fork = { archive, scenario:"repair", moves:[] };
const request = (method:string, params:object = {}) => ({ jsonrpc:"2.0", id:7, method, params });

const hello = { protocolVersion:"2025-06-18", capabilities:{}, clientInfo:{name:"reader",version:"1"} };

it("refuses malformed handshakes without consuming the opportunity to initialise", () => {
  const respond = rpc();
  for (const params of [undefined, {}, null, [], { ...hello, capabilities:null }, { ...hello, capabilities:[] },
      { ...hello, protocolVersion:1 }, { ...hello, protocolVersion:"" }, { ...hello, clientInfo:{name:"x"} }]) {
    expect(respond({ ...request("initialize"), params })).toMatchObject({error:{code:-32602}});
  }
  expect(respond({...request("initialize",hello), id:1.5})).toHaveProperty("error");
  expect(respond(request("initialize",hello))).toHaveProperty("result");
  respond({jsonrpc:"2.0",method:"notifications/initialized",params:[]});
  expect(respond(request("tools/list"))).toHaveProperty("error");
  respond({jsonrpc:"2.0",method:"notifications/initialized"});
  expect(respond(request("tools/list"))).toHaveProperty("result");
});

it("uses the same operation for direct calls and MCP without exposing a town mutation", () => {
  const respond = rpc();
  expect(respond(request("tools/list"))).toHaveProperty("error");
  expect(respond(request("initialize",hello))).toMatchObject({
    result:{protocolVersion:"2025-06-18",capabilities:{tools:{}}}
  });
  expect(respond({jsonrpc:"2.0",method:"notifications/initialized"})).toBeUndefined();
  expect(respond(request("tools/list"))).toMatchObject({result:{tools:operations}});
  expect(operations.every(t=>t.annotations.readOnlyHint)).toBe(true);
  const proposal = invoke("routes.plan",{fork,priority:"coast"});
  const examples = {
    "archive.inspect":{archive}, "history.fork":{archive,scenario:"repair"},
    "history.step":{fork,to:"coast"}, "outcomes.compare":{archive},
    "routes.plan":{fork,priority:"coast"}, "proposal.review":{fork,proposal},
    "council.replay":{fork:{...fork,moves:["inland","coast","coast"]},decision:"reserve",trips:1},
    "archive.export":{fork,selection:["fork","chronicle"]}
  };
  expect(operations.map(x=>x.name).sort()).toEqual(Object.keys(examples).sort());
  for(const [name,args] of Object.entries(examples)) {
    const output = invoke(name,args);
    expect(respond(request("tools/call",{name,arguments:args}))).toMatchObject({
      id:7,result:{content:[{type:"text",text:JSON.stringify(output)}]}
    });
  }
  expect(respond(request("tools/call",{name:"history.apply",arguments:{fork}}))).toHaveProperty("error");
  expect(respond(request("tools/call",{name:"archive.inspect",arguments:{archive:{...archive,hidden:1}}})))
    .toMatchObject({result:{isError:true}});
});

it("accepts no private side channels, path parameters or implicit writes", () => {
  expect(() => invoke("archive.export",{fork,selection:["fork"],path:"outside"})).toThrow();
  expect(() => invoke("constructor",{})).toThrow();
  expect(() => invoke("proposal.review",{fork,proposal:{}})).toThrow();
  expect(() => invoke("archive.inspect",{archive:null})).toThrow();
});

it("serves public arguments only and fails closed on a foreign origin or hidden inventory", async () => {
  const { createServer } = await import("node:http");
  const { api } = await import("./api.js");
  const host = createServer((req,res)=>void api(req,res,"http://127.0.0.1"));
  host.listen(0,"127.0.0.1");
  await once(host,"listening");
  try {
    const addr=host.address();
    if (!addr || typeof addr==="string") throw new Error("Missing test port");
    const url="http://127.0.0.1:"+addr.port+"/api/river";
    const call = (args: object, origin="http://127.0.0.1") => fetch(url+"/archive.inspect", {
      method:"POST", headers:{ origin, "Content-Type":"Application/JSON; charset=utf-8" }, body:JSON.stringify(args)
    });
    expect(await (await fetch(url)).json()).toEqual(operations);
    expect(await (await call({archive})).json()).toEqual(archive);
    expect((await call({archive},"https://example.invalid")).status).toBe(403);
    const invalid = await call({archive:{...archive,inventory:"hidden"}});
    expect(invalid.status).toBe(400);
    expect(await invalid.text()).not.toContain("hidden");
    expect((await call({archive,padding:"x".repeat(65537)})).status).toBe(413);
  } finally {
    host.close();
    await once(host,"close");
  }
});

it("keeps validation and discovery intact when a caller tries to edit a schema", () => {
  const schema = operations.find(op => op.name === "archive.inspect")!.inputSchema;
  const args = {archive, unexpected:true};
  expect(() => invoke("archive.inspect", args)).toThrow();
  const changed = Reflect.set(schema.required, 1, "unexpected");
  try {
    expect(() => invoke("archive.inspect", args)).toThrow();
    expect(invoke("archive.inspect", {archive})).toEqual(archive);
    expect(schema.required).toEqual(["archive"]);
    expect(Reflect.set(schema.properties, "unexpected", {})).toBe(false);
    expect(Reflect.set(operations, 0, null)).toBe(false);
  } finally {
    if (changed) schema.required.pop();
  }
});

it("validates a callable client's archive version exactly once", () => {
  let reads = 0;
  const input = {
    get schema() { return ++reads === 1 ? "crossing/1" : "crossing/2"; },
    recorded: "port"
  };
  expect(invoke("archive.inspect", { archive: input })).toEqual(archive);
  expect(reads).toBe(1);
  expect(() => invoke("archive.inspect", { archive: input })).toThrow("Unsupported crossing rules.");
});
