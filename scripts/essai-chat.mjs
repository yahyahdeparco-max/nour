// Deux vraies personnes virtuelles se parlent dans l'appli, puis leurs comptes sont supprimés.
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import assert from 'node:assert';
const CODE = process.env.CODE; assert(CODE, 'CODE manquant');
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', woff2: 'font/woff2' };
http.createServer((q, r) => { const f = 'sortie' + (q.url === '/' ? '/index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8099);
const b = await chromium.launch(), n = Date.now().toString(36).slice(-5), mdp = 'essai-' + Math.random().toString(36).slice(2) + 'X9';
const erreurs = [];
async function personne(pseudo) {
  const c = await b.newContext({ viewport: { width: 390, height: 800 }, locale: 'fr-FR', timezoneId: 'Europe/Paris' }), p = await c.newPage();
  p.on('pageerror', e => erreurs.push(pseudo + ' : ' + e.message)); p.pseudo = pseudo;
  await p.goto('http://localhost:8099/#communaute'); await p.waitForSelector('#cp', { timeout: 20000 }); return p;
}
async function inscrire(p, code = CODE, pseudo = p.pseudo) {
  await p.click('[data-a=chMode][data-v="1"]'); await p.fill('#cp', pseudo); await p.fill('#cm', mdp); await p.fill('#cc', code); await p.click('form[data-f=inscrit] button.b');
}
const etape = t => console.log('✓ ' + t);
const A = await personne('EssaiA' + n), B = await personne('Essai B ' + n), comptes = [];
try {
  await inscrire(A, 'NOUR-FAUX-CODE'); await A.waitForSelector('#ce:not([hidden])'); assert.match(await A.textContent('#ce'), /invitation/); etape('un faux code est refusé');
  await A.reload(); await A.waitForSelector('#cp'); await inscrire(A); await A.waitForSelector('#tp', { timeout: 20000 }); comptes.push(A); etape('compte A créé');
  await inscrire(B, CODE, A.pseudo.toUpperCase()); await B.waitForSelector('#ce:not([hidden])'); assert.match(await B.textContent('#ce'), /déjà pris/); etape('un pseudo déjà pris est refusé');
  await B.reload(); await B.waitForSelector('#cp'); await inscrire(B); await B.waitForSelector('#tp', { timeout: 20000 }); comptes.push(B); etape('compte B créé');
  await B.waitForTimeout(3000);
  await A.fill('#tp', 'Salam <b>test</b> ' + n); await A.click('.comp .bas .b'); await B.waitForSelector(`#lf >> text=Salam <b>test</b> ${n}`, { timeout: 15000 }); etape('B reçoit le message de A en direct');
  const art = B.locator('#lf > article', { hasText: n }).first();
  await art.locator('[data-a=repondre]').click(); await B.fill('#tr', 'Wa alaykoum salam ' + n); await B.click('form[data-f=rep] .b'); await A.waitForSelector(`#lf >> text=Wa alaykoum salam ${n}`, { timeout: 15000 }); etape('A reçoit la réponse de B');
  await B.locator('#lf > article', { hasText: 'Salam <b>' }).first().locator('[data-a=aime]').first().click(); await A.waitForFunction(() => document.querySelector('#lf [data-a=aime]')?.textContent.trim() === '1', null, { timeout: 15000 }); etape("A voit le j'aime de B");
  await B.evaluate(() => location.hash = 'hadiths'); await B.waitForTimeout(700); await B.locator('#h13 [data-a=partager]').click(); await B.waitForSelector('#joint .ext'); await B.click('.comp .bas .b'); await A.waitForSelector('#lf .ext >> text=Aucun de vous', { timeout: 15000 }); etape('un hadith partagé arrive avec son texte');
  await A.evaluate(() => location.hash = 'coran'); await A.waitForTimeout(800); await B.fill('#tp', 'Encore un ' + n); await B.click('.comp .bas .b'); await A.waitForSelector('#nav a.neuf', { timeout: 15000 }); etape("un point signale les nouveaux messages sur l'onglet");
  await A.evaluate(() => location.hash = 'communaute'); await A.waitForSelector(`#lf >> text=Encore un ${n}`); await A.screenshot({ path: 'chat.png' });
  assert.equal(await A.locator('#lf article', { hasText: 'Encore un' }).first().locator('[data-a=suppP]').count(), 0); etape("A ne peut pas supprimer un message de B");
  await A.locator('#lf article', { hasText: 'Encore un' }).first().locator('[data-a=signaler]').click(); await A.waitForTimeout(1200); assert.equal(await A.locator('#lf article', { hasText: 'Encore un' }).count(), 0); etape('un message signalé disparaît');
  const s = B.locator('#lf > article', { hasText: 'Encore un' }).first().locator('[data-a=suppP]'); await s.click(); await s.click(); await B.waitForTimeout(1500); assert.equal(await B.locator('#lf article', { hasText: 'Encore un' }).count(), 0); etape('B supprime son message');
  await A.reload(); await A.waitForSelector('#tp', { timeout: 20000 }); etape('A reste connecté après fermeture');
  await A.evaluate(() => location.hash = 'reglages'); await A.waitForSelector('[data-a=chSort]'); await A.click('[data-a=chSort]'); await A.waitForTimeout(1200); await A.evaluate(() => location.hash = 'communaute'); await A.waitForSelector('#cp'); await A.fill('#cp', ' ' + A.pseudo.toLowerCase() + ' '); await A.fill('#cm', 'mauvais-mot-de-passe'); await A.click('form[data-f=connecte] button.b'); await A.waitForSelector('#ce:not([hidden])'); etape('un mauvais mot de passe est refusé');
  await A.fill('#cm', mdp); await A.click('form[data-f=connecte] button.b'); await A.waitForSelector('#tp', { timeout: 20000 }); etape('A se reconnecte');
} catch (e) { await A.screenshot({ path: 'chat.png' }); await B.screenshot({ path: 'chatB.png' }); console.log('ÉCHEC', e.message); console.log('A :', (await A.innerText('.page:not(.part)')).slice(0, 700)); console.log('B :', (await B.innerText('.page:not(.part)')).slice(0, 700)); process.exitCode = 1; }
for (const p of comptes) try { await p.evaluate(() => location.hash = 'reglages'); await p.waitForSelector('[data-a=chSupp]', { timeout: 8000 }); await p.waitForTimeout(600); await p.click('[data-a=chSupp]'); await p.click('[data-a=chSupp]'); await p.waitForSelector('text=Ouvrir le chat', { timeout: 15000 }); etape('compte supprimé : ' + p.pseudo); } catch (e) { console.log('Compte non supprimé', p.pseudo, e.message.slice(0, 200)); process.exitCode = 1; }
if (erreurs.length) { console.log('Erreurs', erreurs); process.exitCode = 1; }
await b.close(); process.exit();
