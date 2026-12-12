// Servidor de IA de «Código de Calle» (Cloudflare Workers AI).
// Analiza la descripción de una actuación y propone qué fichas de la app encajan.
// La IA solo puede elegir entre las fichas que le manda la app (las de su base de datos).
//
// Qué necesita en Cloudflare (Worker «calle»):
//   · Enlace «Workers AI» con el nombre de variable AI
//   · Secreto CODIGO_UNIDAD: el código que das a los compañeros para usarlo
//   · (Recomendado) Enlace «Espacio de nombres de KV» con el nombre LIMITES, para
//     poner un tope de consultas al día y que nadie gaste toda la cuota gratuita
//   · (Opcional) Variables LIMITE_DIA (total al día, por defecto 45) y
//     LIMITE_DISPOSITIVO (por móvil y día, por defecto 10)
//
// No guarda los textos que recibe. Antes de enviarlos a la IA borra lo que
// parezca un DNI, NIE, matrícula, teléfono o correo.

const MODELOS = ['@cf/openai/gpt-oss-120b', '@cf/google/gemma-4-26b-a4b-it'];
const ORIGENES = ['https://naramsin24.github.io'];

const REGLAS = `Eres un asistente de consulta para agentes de la Policía Local de València. Ayudas a encajar una actuación en las infracciones de la app «Código de Calle».
Reglas:
- Solo puedes proponer fichas de la lista FICHAS, usando su id exacto. Nunca inventes artículos, importes ni normas.
- Si nada de la lista encaja con una parte del relato, dilo en «fuera».
- Si los hechos pueden ser delito, avísalo en «delito» (solo si hay indicios en el relato).
- Distingue lo que está claro de lo que depende de datos que faltan; pregúntalos en «preguntas».
- No uses datos personales. Escribe en español de España, claro y breve, en lenguaje policial.
- Eres una ayuda orientativa: la decisión es del agente.`;

const ESQUEMA = `Responde SOLO con un objeto JSON válido, sin texto antes ni después, con esta forma:
{"resumen":"2 o 3 frases con la valoración general",
 "propuestas":[{"id":"id exacto de FICHAS","conducta":número de la conducta (empezando en 0) si la ficha tiene conductas o null,"motivo":"por qué encaja, en una frase","certeza":"alta|media|baja","comprobar":"qué hay que confirmar antes de denunciar, o vacío"}],
 "delito":"posible delito y por qué, o vacío",
 "pasos":["pasos de actuación en orden, breves"],
 "preguntas":["datos que faltan para decidir"],
 "fuera":"partes del relato que no cubre ninguna ficha, o vacío"}
Máximo 5 propuestas, de la más a la menos clara, sin repetir la misma ficha con la misma conducta. Sé breve: «motivo» y «comprobar» de una frase corta (menos de 20 palabras), como mucho 5 pasos y 3 preguntas.`;

// Datos personales que se borran antes de enviar nada a la IA
const LIMPIAR = [
  [/\b\d{8}\s?-?[A-HJ-NP-TV-Z]\b/gi, '[DNI]'],
  [/\b[XYZ]\s?-?\d{7}\s?-?[A-Z]\b/gi, '[NIE]'],
  [/\b\d{4}\s?-?[BCDFGHJKLMNPRSTVWXYZ]{3}\b/gi, '[MATRÍCULA]'],
  [/\b[A-Z]{1,2}\s?-?\d{4}\s?-?[A-Z]{1,2}\b/g, '[MATRÍCULA]'],
  [/(?:\+34\s?)?\b[6789]\d{2}[\s.]?\d{3}[\s.]?\d{3}\b/g, '[TELÉFONO]'],
  [/[\w.+-]+@[\w-]+\.[\w.]+/g, '[CORREO]'],
];
const limpiar = t => LIMPIAR.reduce((s, [re, r]) => s.replace(re, r), String(t || ''));

export default {
  async fetch(req, env) {
    const origen = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ORIGENES.includes(origen) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origen) ? origen : ORIGENES[0],
      'Access-Control-Allow-Headers': 'Content-Type, X-Codigo',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Vary': 'Origin',
    };
    const json = (d, st = 200) => new Response(JSON.stringify(d), { status: st, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const ruta = new URL(req.url).pathname.replace(/\/+$/, '') || '/';
    const codigoOk = !!env.CODIGO_UNIDAD && req.headers.get('X-Codigo') === env.CODIGO_UNIDAD;
    if (ruta === '/' || ruta === '/ping') return json({ ok: true, servicio: 'calle', ia: !!env.AI, codigo: !!env.CODIGO_UNIDAD, codigoOk, limites: !!env.LIMITES });
    if (!codigoOk) return json({ error: 'Código de acceso incorrecto' }, 401);
    if (!env.AI) return json({ error: 'Falta el enlace de Workers AI (nombre de variable AI)' }, 500);
    if (ruta !== '/analizar' || req.method !== 'POST') return json({ error: 'Ruta desconocida' }, 404);

    let b;
    try { b = await req.json(); } catch (e) { return json({ error: 'Petición no válida' }, 400); }
    const texto = limpiar(String(b.texto || '').trim().slice(0, 1500));
    if (texto.length < 8) return json({ error: 'Describe un poco más la actuación' }, 400);
    const fichas = (Array.isArray(b.fichas) ? b.fichas : []).slice(0, 30);
    const ids = new Set(fichas.map(f => String(f.id)));

    // Límite de consultas al día (total y por móvil)
    let quedan = null;
    if (env.LIMITES) {
      const dia = new Date().toISOString().slice(0, 10), disp = String(b.disp || 'anonimo').replace(/[^\w-]/g, '').slice(0, 40) || 'anonimo';
      const maxDia = +env.LIMITE_DIA || 45, maxDisp = +env.LIMITE_DISPOSITIVO || 10;
      const kG = 'g:' + dia, kD = 'd:' + dia + ':' + disp;
      const [g, d] = await Promise.all([env.LIMITES.get(kG), env.LIMITES.get(kD)]).then(v => v.map(x => +x || 0));
      if (g >= maxDia) return json({ error: 'Se ha llegado al máximo de consultas de hoy para todos. Vuelve a probar mañana.' }, 429);
      if (d >= maxDisp) return json({ error: `Has hecho ya ${maxDisp} consultas hoy desde este móvil. Vuelve a probar mañana.` }, 429);
      await Promise.all([env.LIMITES.put(kG, String(g + 1), { expirationTtl: 172800 }), env.LIMITES.put(kD, String(d + 1), { expirationTtl: 172800 })]);
      quedan = Math.max(0, Math.min(maxDisp - d - 1, maxDia - g - 1));
    }

    const lista = fichas.map(f => {
      const c = Array.isArray(f.textos) && f.textos.length ? '\n  Conductas: ' + f.textos.slice(0, 6).map((t, i) => `(${i}) ${String(t).slice(0, 140)}`).join(' | ') : '';
      return `- id: ${f.id} | ${f.tit} | ${f.ambito || ''} · ${f.norma || ''} | ${f.penal ? 'DELITO' : 'Calificación: ' + (f.grav || '')} | Precepto: ${String(f.infr || '').slice(0, 120)}
  Hecho: ${String(f.hechos || '').slice(0, 320)}${c}${f.nota ? '\n  Nota: ' + String(f.nota).slice(0, 200) : ''}${f.prot ? '\n  Protocolo: ' + f.prot : ''}`;
    }).join('\n');

    const messages = [
      { role: 'system', content: REGLAS },
      { role: 'user', content: `ACTUACIÓN (descrita por el agente):\n${texto}\n\nFICHAS de la app que el buscador considera relacionadas:\n${lista || '(ninguna)'}\n\n${ESQUEMA}` },
    ];
    let ultimo;
    for (const modelo of MODELOS) {
      try {
        const r = await env.AI.run(modelo, { messages, max_tokens: 3500, temperature: 0.2 });
        const t = textoDe(r).replace(/<think>[\s\S]*?<\/think>/g, '').trim();
        if (!t) { ultimo = new Error('Respuesta vacía'); continue; }
        const o = sacarJSON(t);
        if (!o) return json({ texto: t, modelo, quedan });
        const vistas = new Set();
        o.propuestas = (Array.isArray(o.propuestas) ? o.propuestas : []).filter(p => {
          if (!p || !ids.has(String(p.id))) return false;
          const k = p.id + '|' + p.conducta; if (vistas.has(k)) return false; vistas.add(k); return true;
        }).slice(0, 6);
        for (const k of ['pasos', 'preguntas']) o[k] = (Array.isArray(o[k]) ? o[k] : []).map(String).slice(0, 8);
        for (const k of ['resumen', 'delito', 'fuera']) o[k] = typeof o[k] === 'string' ? o[k] : '';
        return json({ ...o, modelo, quedan });
      } catch (e) { ultimo = e; }
    }
    const m = String(ultimo && ultimo.message || ultimo || '');
    if (/neuron|quota|limit|4006|capacity/i.test(m)) return json({ error: 'Se ha gastado la cuota gratuita de IA de hoy. Vuelve a probar mañana.' }, 429);
    return json({ error: 'La IA no ha contestado: ' + m }, 502);
  },
};

function textoDe(r) {
  if (!r) return '';
  if (typeof r === 'string') return r;
  if (typeof r.response === 'string') return r.response;
  if (r.response && typeof r.response === 'object') return JSON.stringify(r.response);
  const c = r.choices && r.choices[0];
  if (c && c.message && typeof c.message.content === 'string') return c.message.content;
  if (Array.isArray(r.output)) for (const o of r.output) if (o && o.type === 'message' && Array.isArray(o.content)) { const t = o.content.map(x => x && (x.text || '')).join(''); if (t) return t; }
  if (r.result) return textoDe(r.result);
  return '';
}
function sacarJSON(t) {
  const a = t.indexOf('{'); if (a < 0) return null;
  const z = t.lastIndexOf('}');
  if (z > a) { try { return JSON.parse(t.slice(a, z + 1)); } catch (e) {} }
  let s = t.slice(a);
  for (let intento = 0; intento < 40 && s.length > 1; intento++) {
    const pila = []; let enTexto = false, esc = false;
    for (const c of s) {
      if (enTexto) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') enTexto = false; continue; }
      if (c === '"') enTexto = true; else if (c === '{' || c === '[') pila.push(c); else if (c === '}' || c === ']') pila.pop();
    }
    let cierre = (enTexto ? '"' : '') + pila.reverse().map(c => c === '{' ? '}' : ']').join('');
    try { return JSON.parse(s.replace(/[,:\s]+$/, '') + cierre); } catch (e) {}
    // quita el último trozo incompleto (hasta la coma anterior) y vuelve a probar
    const k = Math.max(s.lastIndexOf(','), s.lastIndexOf('['), s.lastIndexOf('{'));
    if (k <= 0) break;
    s = s.slice(0, s[k] === ',' ? k : k + 1);
  }
  return null;
}
