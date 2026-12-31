// Escribe en cada página la versión de portfolio.css (los primeros 10 caracteres de su hash).
// Así el navegador puede guardarlo un año y aun así recibir los cambios al instante.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const pages = ['index.html', '404.html', 'apps/index.html', 'revision-profesional/index.html', 'desarrollo-y-mejoras-web/index.html', 'privacidad/index.html'];
const version = createHash('sha256').update(readFileSync('portfolio.css')).digest('hex').slice(0, 10);
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const next = html.replace(/href="\/portfolio\.css(?:\?v=\w+)?"/, `href="/portfolio.css?v=${version}"`);
  if (next !== html) writeFileSync(page, next);
}
console.log(`portfolio.css?v=${version}`);
