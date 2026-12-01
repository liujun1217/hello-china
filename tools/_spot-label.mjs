import fs from "node:fs";
import dns from "node:dns";
const ROOT = "D:/DSHSpace/hello-china";
dns.setDefaultResultOrder("ipv4first");
const list = JSON.parse(fs.readFileSync(ROOT + "/tools/_spot-downloaded.json", "utf8"));

function file(url) {
  const m = url && url.match(/Special:FilePath\/([^?]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}
function usable(url) {
  const n = file(url);
  return !!n && /\.(jpe?g|png|webp)$/i.test(n) && !/logo|map|seal|flag|diagram|plan|icon|chart|svg|poster|banner/i.test(n);
}
async function query(name) {
  const q = `SELECT ?s ?img WHERE { ?s rdfs:label "${name.replace(/"/g, '\\"')}"@en . ?s foaf:depiction ?img } LIMIT 12`;
  const u = "https://dbpedia.org/sparql?format=json&query=" + encodeURIComponent(q);
  for (let i = 1; i <= 2; i++) {
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(25000), headers: { "User-Agent": "HelloChinaDemo/1.0" } });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      return d.results.bindings.map((b) => b.img.value).filter(usable);
    } catch { if (i === 2) return []; }
  }
}

const queue = [...list];
const results = new Map();
let done = 0;
async function worker() {
  while (queue.length) {
    const item = queue.shift();
    const urls = await query(item.name);
    results.set(item.key, [...new Set(urls)]);
    done++;
    if (done % 10 === 0) console.log("label", done, "/", list.length, "with3", [...results.values()].filter((x) => x.length >= 3).length);
    await new Promise((r) => setTimeout(r, 60));
  }
}
await Promise.all([worker(), worker(), worker(), worker(), worker()]);
for (const item of list) item.labelSources = results.get(item.key) || [];
fs.writeFileSync(ROOT + "/tools/_spot-label.json", JSON.stringify(list, null, 2));
console.log("with3", list.filter((x) => x.labelSources.length >= 3).length, "of", list.length);
