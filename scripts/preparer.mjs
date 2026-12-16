// Rassemble l'appli, le Coran et les polices dans sortie/ pour que tout marche sans connexion.
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const S = 'sortie';
fs.rmSync(S, { recursive: true, force: true });
fs.cpSync('web', S, { recursive: true });
fs.mkdirSync(`${S}/quran`); fs.mkdirSync(`${S}/fonts`);
fs.mkdirSync('.paquets', { recursive: true });
fs.writeFileSync('.paquets/package.json', '{"private":true}');
execSync('npm install --no-audit --no-fund --ignore-scripts quran-json@3.1.2 @supabase/supabase-js@2 @fontsource/amiri@5 @fontsource/amiri-quran@5 @fontsource/figtree@5 @fontsource/reem-kufi@5', { cwd: '.paquets', stdio: 'inherit' });
const M = '.paquets/node_modules';

let total = 0;
for (let n = 1; n <= 114; n++) {
  const c = JSON.parse(fs.readFileSync(`${M}/quran-json/dist/chapters/fr/${n}.json`, 'utf8'));
  if (c.id !== n || c.verses.length !== c.total_verses) throw Error(`Sourate ${n} incomplète`);
  total += c.verses.length;
  fs.writeFileSync(`${S}/quran/${n}.json`, JSON.stringify(c.verses.map(v => ({ a: v.text, f: v.translation, p: v.transliteration }))));
}
if (total !== 6236) throw Error(`Il faut 6236 versets, pas ${total}`);

let css = '';
for (const [p, graisses] of [['amiri', [400]], ['amiri-quran', [400]], ['figtree', [400, 500, 600, 700]], ['reem-kufi', [500, 600, 700]]])
  for (const g of graisses) {
    const t = fs.readFileSync(`${M}/@fontsource/${p}/${g}.css`, 'utf8').replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '');
    for (const [, f] of t.matchAll(/url\(\.\/files\/([^)]+)\)/g)) fs.copyFileSync(`${M}/@fontsource/${p}/files/${f}`, `${S}/fonts/${f}`);
    css += t.replaceAll('./files/', '');
  }
fs.writeFileSync(`${S}/fonts/polices.css`, css);

fs.copyFileSync(`${M}/@supabase/supabase-js/dist/umd/supabase.js`, `${S}/supabase.js`);

let h = fs.readFileSync(`${S}/index.html`, 'utf8');
const avant = h;
h = h.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/polices.css">\n<script>window.NOUR_LOCAL = true</script>');
h = h.replace('<script src="app.js">', '<script src="supabase.js"></script>\n<script src="serveur.js"></script>\n<script src="app.js">');
if (!h.includes('serveur.js')) throw Error('Chat non branché');
if (h === avant) throw Error('Lien des polices introuvable dans index.html');
fs.writeFileSync(`${S}/index.html`, h);
console.log(`Prêt : ${total} versets, ${fs.readdirSync(`${S}/fonts`).length - 1} fichiers de police`);
