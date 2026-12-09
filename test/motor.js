// Carga los datos y el buscador de la app en Node (sin DOM). Uso: require("./motor")(dirRepo)
const fs = require("fs"), vm = require("vm"), path = require("path");
module.exports = function (dir) {
  const ctx = { console };
  vm.createContext(ctx);
  const files = ["dgt.js", "datos.js", "claves.js"];
  if (fs.existsSync(path.join(dir, "situaciones.js"))) files.push("situaciones.js");
  let src = files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n;\n");
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const a = html.indexOf("const norm ="), aEnd = html.indexOf("\n", a);
  const b = html.indexOf("// ---------- buscador"), c = html.indexOf("// ---------- filtros");
  src += "\n" + html.slice(a, aEnd) + "\n" + html.slice(b, c);
  src += "\n;globalThis.__api = { buscar, motivoDe, INFRACCIONES, raiz, palabras };";
  vm.runInContext(src, ctx);
  return ctx.__api;
};
