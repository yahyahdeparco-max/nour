// Deux vraies personnes virtuelles se parlent dans l'appli, puis leurs comptes sont supprimés.
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import assert from 'node:assert';
const CODE = process.env.CODE; assert(CODE, 'CODE manquant');
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', woff2: 'font/woff2' };
http.createServer((q, r) => { const f = 'sortie' + (q.url === '/' ? '/index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8099);
const b = await chromium.launch(), n = Date.now().toString(36).slice(-5), mdp = 'essai-' + Math.random().toString(36).slice(2) + 'X9';
const erreurs = [];
async function personne(pseudo, genre) {
  const c = await b.newContext({ viewport: { width: 390, height: 800 }, locale: 'fr-FR', timezoneId: 'Europe/Paris' }), p = await c.newPage();
  p.on('pageerror', e => erreurs.push(pseudo + ' : ' + e.message)); p.pseudo = pseudo; p.genre = genre;
  await p.goto('http://localhost:8099/'); await p.waitForSelector('#cp', { timeout: 20000 }); return p;
}
async function inscrire(p, code = CODE, pseudo = p.pseudo) {
  await p.fill('#cp', pseudo); await p.fill('#cm', mdp); await p.click(`.cx:has([value=${p.genre}])`); await p.fill('#cc', code); await p.click('form[data-f=inscrit] button.b');
}
const va = async (p, h) => { await p.evaluate(h => location.hash = h, h); await p.waitForTimeout(700); };
const entre = async p => { await p.waitForFunction(() => !document.querySelector('#app').classList.contains('ferme'), null, { timeout: 20000 }); comptes.push(p); await va(p, 'communaute'); await p.waitForSelector('#tp', { timeout: 20000 }); };
const son = () => { const n = 8000, w = Buffer.alloc(44 + n, 128); w.write('RIFF', 0); w.writeUInt32LE(36 + n, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(8000, 24); w.writeUInt32LE(8000, 28); w.writeUInt16LE(1, 32); w.writeUInt16LE(8, 34); w.write('data', 36); w.writeUInt32LE(n, 40); return w; };
const etape = t => console.log('✓ ' + t);
const comptes = [], A = await personne('EssaiA' + n, 'homme'), B = await personne('Essai B ' + n, 'homme'), C = await personne('EssaiC' + n, 'femme');
try {
  await va(A, 'communaute'); assert.equal(await A.locator('#tp').count(), 0); assert(await A.locator('#cc').isVisible()); assert(!await A.locator('#rail').isVisible()); etape("sans compte, on ne voit que la création de compte");
  await inscrire(A, 'NOUR-FAUX-CODE'); await A.waitForSelector('#ce:not([hidden])'); assert.match(await A.textContent('#ce'), /invitation/); etape('un faux code est refusé');
  await A.reload(); await A.waitForSelector('#cp'); await inscrire(A); await entre(A); etape('compte A créé');
  await inscrire(B, CODE, A.pseudo.toUpperCase()); await B.waitForSelector('#ce:not([hidden])'); assert.match(await B.textContent('#ce'), /déjà pris/); etape('un pseudo déjà pris est refusé');
  await B.reload(); await B.waitForSelector('#cp'); await inscrire(B); await entre(B); await inscrire(C); await entre(C); assert.match(await C.textContent('h1'), /femmes/); assert.match(await B.textContent('h1'), /hommes/); etape('comptes B (homme) et C (femme) créés');
  await B.waitForTimeout(3000);
  await A.fill('#tp', 'Salam <b>test</b> ' + n); await A.click('.comp .bas .b'); await B.waitForSelector(`#lf >> text=Salam <b>test</b> ${n}`, { timeout: 15000 }); etape('B reçoit le message de A en direct');
  const art = B.locator('#lf > article', { hasText: n }).first();
  await art.locator('[data-a=repondre]').click(); await B.fill('#tr', 'Wa alaykoum salam ' + n); await B.click('form[data-f=rep] .b'); await A.waitForSelector(`#lf >> text=Wa alaykoum salam ${n}`, { timeout: 15000 }); etape('A reçoit la réponse de B');
  await C.fill('#tp', 'Entre nous ' + n); await C.click('.comp .bas .b'); await C.waitForSelector(`#lf >> text=Entre nous ${n}`, { timeout: 15000 }); await A.waitForTimeout(3000);
  for (const p of [A, B]) assert(!(await p.innerText('#lf')).includes('Entre nous')); assert(!(await C.innerText('#lf')).includes('Salam <b>')); await C.reload(); await va(C, 'communaute'); await C.waitForSelector(`#lf >> text=Entre nous ${n}`, { timeout: 20000 }); assert(!(await C.innerText('#lf')).includes('alaykoum')); etape('hommes et femmes ne voient pas leurs messages, même après rechargement');
  await va(A, 'podcasts'); await A.click('[data-a=form]'); await A.setInputFiles('#mf', { name: 'rappel.wav', mimeType: 'audio/wav', buffer: son() }); await A.fill('#mt', 'Rappel ' + n); await A.click('form[data-f=media] button.b'); await A.waitForSelector(`article >> text=Rappel ${n}`, { timeout: 20000 }); etape('A publie un podcast');
  for (const p of [B, C]) { await va(p, 'podcasts'); await p.reload(); await p.waitForTimeout(5000); }
  await B.waitForSelector(`article >> text=Rappel ${n}`, { timeout: 15000 }); await B.waitForFunction(() => document.querySelector('article audio')?.duration > .9, null, { timeout: 15000 }); await B.screenshot({ path: 'chat-podcast.png' }); assert(!(await C.innerText('.page:not(.part)')).includes('Rappel ' + n)); etape("B l'écoute, C ne le voit pas");
  for (const p of [A, B, C]) await va(p, 'communaute'); await B.waitForSelector('#tp'); await A.waitForSelector('#tp');
  await va(C, 'coran-112'); await C.waitForSelector('#v1'); await C.click('#v1 [data-a=ecoute]'); await C.waitForFunction(async () => { const d = await new Promise(r => { const q = indexedDB.open('nour'); q.onsuccess = () => { const g = q.result.transaction('a').objectStore('a').get(6222); g.onsuccess = () => { r(g.result?.size || 0); q.result.close(); }; }; }); return d > 5000; }, null, { timeout: 20000 }); etape("la récitation de l'imam se charge et reste gardée");
  await B.locator('#lf > article', { hasText: 'Salam <b>' }).first().locator('[data-a=aime]').first().click(); await A.waitForFunction(() => document.querySelector('#lf [data-a=aime]')?.textContent.trim() === '1', null, { timeout: 15000 }); etape("A voit le j'aime de B");
  await B.evaluate(() => location.hash = 'hadiths'); await B.waitForTimeout(700); await B.locator('#h13 [data-a=partager]').click(); await B.waitForSelector('#joint .ext'); await B.click('.comp .bas .b'); await A.waitForSelector('#lf .ext >> text=Aucun de vous', { timeout: 15000 }); etape('un hadith partagé arrive avec son texte');
  await A.evaluate(() => location.hash = 'coran'); await A.waitForTimeout(800); await B.fill('#tp', 'Encore un ' + n); await B.click('.comp .bas .b'); await A.waitForSelector('#nav a.neuf', { timeout: 15000 }); etape("un point signale les nouveaux messages sur l'onglet");
  await A.evaluate(() => location.hash = 'communaute'); await A.waitForSelector(`#lf >> text=Encore un ${n}`); await A.screenshot({ path: 'chat.png' });
  assert.equal(await A.locator('#lf article', { hasText: 'Encore un' }).first().locator('[data-a=suppP]').count(), 0); etape("A ne peut pas supprimer un message de B");
  await A.locator('#lf article', { hasText: 'Encore un' }).first().locator('[data-a=signaler]').click(); await A.waitForTimeout(1200); assert.equal(await A.locator('#lf article', { hasText: 'Encore un' }).count(), 0); etape('un message signalé disparaît');
  const s = B.locator('#lf > article', { hasText: 'Encore un' }).first().locator('[data-a=suppP]'); await s.click(); await s.click(); await B.waitForTimeout(1500); assert.equal(await B.locator('#lf article', { hasText: 'Encore un' }).count(), 0); etape('B supprime son message');
  await A.reload(); await A.waitForSelector('#tp', { timeout: 20000 }); etape('A reste connecté après fermeture');
  await A.evaluate(() => location.hash = 'reglages'); await A.waitForSelector('[data-a=chSort]'); await A.click('[data-a=chSort]'); await A.waitForTimeout(1200); await A.waitForSelector('#cc'); await A.click('[data-a=chMode]'); await A.waitForSelector('form[data-f=connecte]'); await A.fill('#cp', ' ' + A.pseudo.toLowerCase() + ' '); await A.fill('#cm', 'mauvais-mot-de-passe'); await A.click('form[data-f=connecte] button.b'); await A.waitForSelector('#ce:not([hidden])'); etape('un mauvais mot de passe est refusé');
  await A.fill('#cm', mdp); await A.click('form[data-f=connecte] button.b'); await A.waitForFunction(() => !document.querySelector('#app').classList.contains('ferme'), null, { timeout: 20000 }); etape('A se reconnecte');
} catch (e) { await A.screenshot({ path: 'chat.png' }); await B.screenshot({ path: 'chatB.png' }); await C.screenshot({ path: 'chatC.png' }); console.log('ÉCHEC', e.message); console.log('A :', (await A.innerText('.page:not(.part)')).slice(0, 700)); console.log('C :', (await C.innerText('.page:not(.part)')).slice(0, 400)); console.log('B :', (await B.innerText('.page:not(.part)')).slice(0, 700)); process.exitCode = 1; }
for (const p of comptes) try { await p.evaluate(() => location.hash = 'reglages'); await p.waitForSelector('[data-a=chSupp]', { timeout: 8000 }); await p.waitForTimeout(600); await p.click('[data-a=chSupp]'); await p.click('[data-a=chSupp]'); await p.waitForSelector('#cc', { timeout: 20000 }); etape('compte supprimé : ' + p.pseudo); } catch (e) { console.log('Compte non supprimé', p.pseudo, e.message.slice(0, 200)); process.exitCode = 1; }
if (erreurs.length) { console.log('Erreurs', erreurs); process.exitCode = 1; }
await b.close(); process.exit();
