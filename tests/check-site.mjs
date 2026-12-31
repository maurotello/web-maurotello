// Comprobaciones estáticas del sitio: node tests/check-site.mjs
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const pages = ['index.html', '404.html', 'apps/index.html', 'revision-profesional/index.html', 'desarrollo-y-mejoras-web/index.html', 'privacidad/index.html'];
const fail = [];
const ok = (cond, msg) => { if (!cond) fail.push(msg); };

const cssVersion = createHash('sha256').update(readFileSync('portfolio.css')).digest('hex').slice(0, 10);
const sitemap = readFileSync('sitemap.xml', 'utf8');
const ids = {};
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  ids[p] = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
}

for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  ok((html.match(/<h1[\s>]/g) || []).length === 1, `${p}: debe tener exactamente un H1`);
  ok(/<html lang="es-AR">/.test(html), `${p}: falta lang es-AR`);
  ok(/<title>[^<]{10,70}<\/title>/.test(html), `${p}: title ausente o fuera de 10-70 caracteres`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  ok(desc && desc[1].length >= 50 && desc[1].length <= 165, `${p}: meta description ausente o fuera de 50-165 caracteres`);
  ok(html.includes(`href="/portfolio.css?v=${cssVersion}"`), `${p}: la versión de portfolio.css no coincide, corré npm run build:css`);
  ok(!/fonts\.(?:googleapis|gstatic)\.com/.test(html), `${p}: las fuentes se sirven desde /fonts, no desde Google`);
  ok(!/maurogtello/.test(html), `${p}: quedó la cuenta vieja de X`);
  ok(!/En desarrollo/.test(html), `${p}: RADAR no debe figurar como "En desarrollo"`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { fail.push(`${p}: JSON-LD inválido (${e.message})`); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    ok(/\salt="[^"]+"/.test(m[0]), `${p}: imagen sin alt: ${m[0].slice(0, 80)}`);
    ok(/\swidth="\d+"/.test(m[0]) && /\sheight="\d+"/.test(m[0]), `${p}: imagen sin width/height: ${m[0].slice(0, 80)}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    ok(/rel="[^"]*noopener/.test(m[0]), `${p}: target _blank sin noopener`);
  }
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const [path, hash] = m[1].split('?')[0].concat(m[1].includes('#') ? `#${m[1].split('#')[1]}` : '').split('#');
    let file = path === '/' || path === '' ? 'index.html' : path.replace(/^\//, '');
    if (file.endsWith('/')) file += 'index.html';
    ok(existsSync(file), `${p}: enlace interno roto ${m[1]}`);
    if (hash && ids[file]) ok(ids[file].has(hash), `${p}: ancla inexistente ${m[1]}`);
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) ok(ids[p].has(m[1]), `${p}: ancla inexistente #${m[1]}`);
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (p !== '404.html') {
    ok(canon, `${p}: falta canonical`);
    if (canon) ok(sitemap.includes(`<loc>${canon[1]}</loc>`), `${p}: la canonical no está en sitemap.xml`);
  } else {
    ok(/noindex/.test(html), '404.html debe ser noindex');
  }
}

// Anclas que pueden estar enlazadas desde redes o bios: no deben desaparecer.
for (const a of ['sobre-mi', 'especialidades', 'trayectoria', 'ia-prompts', 'diseno-web', 'proyectos', 'filosofia', 'apps', 'contacto']) {
  ok(ids['index.html'].has(a), `index.html: se perdió el ancla #${a}`);
}

if (fail.length) { console.error(fail.map(f => '✗ ' + f).join('\n')); process.exit(1); }
console.log(`✓ ${pages.length} páginas revisadas sin problemas`);
