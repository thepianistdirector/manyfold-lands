import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

// Capture only the authored replay shell, never the running page or form state.
const page = readFileSync("index.html","utf8");
const marker = '<script type="module" src="/history.js"></script>';
const start = page.indexOf('<section id="history">');
const end = page.indexOf(marker);
const style = page.match(/<style>[\s\S]*?<\/style>/)?.[0];
if (start < 0 || end <= start || !style) throw Error("Replay template missing");
const shell = page.slice(start, end);
const bundle = await build({
  entryPoints:["history.js"], bundle:true, platform:"browser", target:"es2022", write:false,
  define:{ REPLAY_SHELL:JSON.stringify(shell), REPLAY_STYLE:JSON.stringify(style) }
});
const source = bundle.outputFiles[0].text;
if (/<\/script/i.test(source)) throw Error("Unsafe inline script boundary");
writeFileSync("dist/town.html",page.replace(marker,()=>"<script>"+source+"</script>"));
