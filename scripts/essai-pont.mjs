// Dans la vraie appli, sur le téléphone virtuel : la dictée répond-elle, et la récitation de l'imam se charge-t-elle ?
const l = await (await fetch('http://127.0.0.1:9229/json')).json(), w = new WebSocket(l.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise((ok, ko) => { w.onopen = ok; w.onerror = ko; });
let n = 0; const at = {}; w.onmessage = e => { const m = JSON.parse(e.data); at[m.id]?.(m); };
const js = e => new Promise(ok => { at[++n] = m => ok(m.result?.exceptionDetails ? 'ERREUR ' + JSON.stringify(m.result.exceptionDetails.exception?.description) : m.result?.result?.value); w.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression: e, awaitPromise: true, returnByValue: true, userGesture: true } })); });
const faux = t => { console.log('ÉCHEC : ' + t); process.exitCode = 1; };
console.log('WebView', await js('navigator.userAgent'));
console.log('Porte visible :', await js(`!!document.querySelector('[name=genre]') && document.querySelector('#app').classList.contains('ferme')`));
if (await js('typeof NourVoix') !== 'object') faux('pont vocal absent');
console.log('Dictée disponible :', await js('NourVoix.dispo()'));
await js('window.VU=[];window.nourVoix=(q,t)=>VU.push([q,t]);NourVoix.commence();0'); await new Promise(r => setTimeout(r, 9000)); await js('NourVoix.finit();0'); await new Promise(r => setTimeout(r, 4000));
const vu = await js('JSON.stringify(VU)'); console.log('Réponses de la dictée :', vu); if (!vu || vu === '[]') faux('la dictée ne répond jamais');
for (const [h, o] of [['https://bmcvxtrkrvkjiwjyvqav.supabase.co/auth/v1/health', 'no-cors'], ['https://cdn.islamic.network/quran/audio/64/ar.hudhaify/6222.mp3', 'no-cors'], ['https://cdn.islamic.network/quran/audio/64/ar.hudhaify/6222.mp3', 'cors']]) console.log(o, h.slice(0, 45), await js(`fetch('${h}',{mode:'${o}'}).then(r=>r.type+' '+r.status,e=>e.message)`));
let son; for (let i = 0; i < 4 && !/"ok":true/.test(son); i++) { if (i) await new Promise(r => setTimeout(r, 5000)); son = await js(`(async()=>{try{const q=await fetch('https://cdn.islamic.network/quran/audio/64/ar.hudhaify/6222.mp3');const b=await q.blob();const a=new Audio(URL.createObjectURL(b));await a.play();await new Promise(r=>setTimeout(r,1500));return JSON.stringify({ok:q.ok,octets:b.size,type:b.type,duree:a.duration,lu:a.currentTime})}catch(e){return 'ERREUR '+e.message}})()`); }
console.log('Récitation :', son); if (!/"ok":true/.test(son)) faux('récitation non lue');
w.close();
