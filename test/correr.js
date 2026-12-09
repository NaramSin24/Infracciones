const api = require("./motor")(process.argv[2]);
const qs = require("fs").readFileSync(process.argv[3], "utf8").split("\n").filter(l => l.trim() && !l.startsWith("#"));
let ok = 0, tot = 0;
for (const l of qs) {
  const [q, esp] = l.split("|").map(s => s.trim());
  const r = api.buscar(q) || [];
  const top = r.slice(0, 3).map(i => i.id);
  let marca = "";
  if (esp) { tot++; const e = esp.split(/\s*,\s*/); const hit = top.some(id => e.some(x => id === x || (x.endsWith("*") && id.startsWith(x.slice(0, -1))))); if (hit) ok++; marca = hit ? "OK " : "XX "; }
  else marca = "-- ";
  console.log(marca + q.padEnd(45) + " n=" + String(r.length).padEnd(4) + top.join(", ") + (process.env.V && r[0] ? "\n      " + api.motivoDe(r[0].id) : ""));
}
if (tot) console.log(`\n${ok}/${tot} con la ficha esperada entre las 3 primeras`);
