// Vloží staticky vyrenderovaný obsah stránek do HTML souborů v dist.
// Díky tomu vidí text i vyhledávače a roboti, kteří nespouštějí JavaScript
// (Seznam, AI crawlery, náhledy odkazů), a text se zobrazí dřív než načte JS.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, 'dist-ssr');
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

for (const [file, appHtml] of Object.entries(render())) {
  const htmlPath = path.join(root, 'dist', file);
  const html = await readFile(htmlPath, 'utf8');

  if (!html.includes(placeholder)) {
    throw new Error(`V ${htmlPath} chybí ${placeholder}`);
  }

  // Náhrada je funkce, protože v textovém řetězci by se znaky jako $& vyhodnotily jako vzor.
  await writeFile(htmlPath, html.replace(placeholder, () => `<div id="root">${appHtml}</div>`));
  console.log(`Předrenderováno: ${(appHtml.length / 1024).toFixed(1)} kB HTML do dist/${file}`);
}

await rm(ssrDir, { recursive: true, force: true });
