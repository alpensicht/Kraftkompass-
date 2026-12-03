(function(){
const $=id=>document.getElementById(id);
const esc=KK.esc, ART=KK.ART, L=KK.L, P=KK.PATHS;
// Speicher (nur auf dem Gerät)
const mem={};
const get=(k,d)=>{try{const v=localStorage.getItem('kk2:'+k);return v==null?d:JSON.parse(v)}catch(e){return k in mem?mem[k]:d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem('kk2:'+k,JSON.stringify(v))}catch(e){};if(!['done','lic','lastP','teamStart'].includes(k))onSet()};
let _ps;function onSet(){clearTimeout(_ps);_ps=setTimeout(()=>{if(cur&&cur.s==='level'&&curId)refreshPersonal(curId)},350)}
const RHY={ankommen:'einmalig',weg:'einmalig',wahrnehmen:'täglich · 30 Sekunden',verstehen:'1× pro Woche',handeln:'täglich · 1 Satz',verbinden:'1× pro Woche',verankern:'alle 4 Wochen',wochen:'1× pro Woche',h1:'täglich · morgens und abends',h2:'einmal, dann bei Bedarf',h3:'mehrmals pro Woche',h4:'1× pro Woche',checkin:'1× pro Woche',kapitel:'1× pro Woche',barometer:'1× pro Woche',gespraech:'bei Bedarf',teamimpuls:'pro Kapitel'};
const today=()=>new Date().toISOString().slice(0,10);
// Zugänge
const LIC={
 GRATIS:{name:'Gratis',p:['bewahren-free'],t:[]},
 PLUS:{name:'Plus',p:['bewahren'],t:[]}, ICH:{name:'Plus',p:['bewahren'],t:[]},
 HEIMWEG:{name:'Heimweg',p:['bewahren-free','heimweg'],t:[]}, RUECKKEHR:{name:'Heimweg',p:['bewahren-free','heimweg'],t:[]},
 TEAM:{name:'Team digital',p:['bewahren-free'],t:['team']}, FIRMA:{name:'Team digital',p:['bewahren-free'],t:['team']},
 FUEHRUNG:{name:'Führung',p:['bewahren-free'],t:['team','fuehrung']},
 DEMO:{name:'Demo (alles offen)',p:['bewahren','heimweg'],t:['team','fuehrung']}
};
// Kauf-Codes (nur als Prüfsumme gespeichert, Weg 1 über Alfima)
const LICH={'1da7694194e7224ba8945bb716316827c5af542c4b05656c50fa13e872f7880c':'PLUS','53a40859890296187b2419fb95e997bcbddecf7d214f382f678e7939e5117e15':'HEIMWEG'};
async function sha(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return ''}}
let lic=get('lic',null);
const L_=()=>LIC[lic]||LIC.GRATIS;
const pathOpen=k=>{const l=L_();if(k==='bewahren')return l.p.includes('bewahren')||l.p.includes('bewahren-free');if(k==='heimweg')return l.p.includes('heimweg');return l.t.includes(k)};
const levelOpen=id=>{const lv=L[id];if(lv.path==='bewahren'){return L_().p.includes('bewahren')||lv.free}return pathOpen(lv.path)};
const done=id=>get('done',{})[id];
const markDone=id=>{const d=get('done',{});d[id]=today();set('done',d)};

function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
function sheet(html){$('sheetIn').innerHTML=html+'<button class="btn block" style="margin-top:16px" data-close>Schliessen</button>';const wasOn=$('sheet').classList.contains('on');$('sheet').classList.add('on');if(!wasOn){try{history.pushState({sheet:1},'',location.hash)}catch(e){}}}
let skipPop=false;
function closeSheet(){if(!$('sheet').classList.contains('on'))return;$('sheet').classList.remove('on');try{if(history.state&&history.state.sheet){skipPop=true;history.back()}}catch(e){}}
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet'||e.target.hasAttribute('data-close'))closeSheet()});

// Navigation
let cur={s:'home'};
function show(s){document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('on',x.id==='s-'+s));$('nav').style.display=s==='login'?'none':'flex';window.scrollTo(0,0)}
function setTab(t){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t))}
function go(r,rep){cur=r;const hh='#'+[r.s,r.k||''].filter(Boolean).join('/');try{if(rep||r.s==='login'||location.hash===hh||!location.hash)history.replaceState(null,'',hh);else history.pushState(null,'',hh)}catch(e){}
 if(!lic&&r.s!=='login'){return go({s:'login'},true)}
 if(r.s==='login'){show('login');return}
 if(r.s==='home'){renderHome();show('home');setTab('home');return}
 if(r.s==='area'){renderArea(r.k);show('area');setTab(P[r.k].area);return}
 if(r.s==='level'){renderLevel(r.k);show('level');setTab(P[L[r.k].path].area);return}
 if(r.s==='progress'){renderProgress();show('progress');setTab('home');return}
 if(r.s==='more'){$('licInfo').textContent='Aktueller Zugang: '+L_().name+'.';show('more');setTab('more');return}
}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>{const t=b.dataset.tab;
 if(t==='home')go({s:'home'});else if(t==='more')go({s:'more'});
 else if(t==='persoenlich')go({s:'area',k:get('lastP','bewahren')==='heimweg'&&pathOpen('heimweg')?'heimweg':'bewahren'});
 else if(t==='team'){go({s:'area',k:pathOpen('team')?'team':'team'})}});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go({s:b.dataset.go}));

// Zugang
$('go').onclick=async()=>{let c=$('code').value.trim().toUpperCase().replace(/Ü/g,'UE');if(!LIC[c]){const k=LICH[await sha(c)];if(k)c=k}if(!LIC[c]){$('err').textContent='Dieser Code ist nicht bekannt.';return}lic=c;set('lic',c);$('err').textContent='';go({s:'home'});setTimeout(licSheet,400)};
$('code').addEventListener('keydown',e=>{if(e.key==='Enter')$('go').click()});
$('switchCode').onclick=()=>{lic=null;set('lic',null);$('code').value='';go({s:'login'})};
$('wipe').onclick=()=>{sheet('<h3>Alle Einträge löschen?</h3><p class="muted">Alle Einträge auf diesem Gerät werden entfernt. Das lässt sich nicht rückgängig machen.</p><button class="btn gold block" id="wipeYes">Ja, löschen</button>');$('wipeYes').onclick=()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('kk2:')&&k!=='kk2:lic').forEach(k=>localStorage.removeItem(k))}catch(e){}Object.keys(mem).forEach(k=>{if(k!=='lic')delete mem[k]});closeSheet();toast('Alle Einträge gelöscht')}};

// Daten sichern und wiederherstellen
$('backup').onclick=async()=>{const data={app:'Kraftkompass',version:1,datum:new Date().toISOString(),eintraege:{}};
 try{Object.keys(localStorage).filter(k=>k.startsWith('kk2:')).forEach(k=>data.eintraege[k]=localStorage.getItem(k))}catch(e){Object.keys(mem).forEach(k=>data.eintraege['kk2:'+k]=JSON.stringify(mem[k]))}
 const name='Kraftkompass-Sicherung-'+today()+'.json';const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});const file=new File([blob],name,{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Kraftkompass-Sicherung'});toast('Sicherung erstellt');return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Sicherung gespeichert')};
$('restore').onclick=()=>$('restoreFile').click();
$('restoreFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{let d;try{d=JSON.parse(rd.result)}catch(x){d=null}
 if(!d||d.app!=='Kraftkompass'||!d.eintraege){toast('Diese Datei ist keine Kraftkompass-Sicherung');return}
 sheet(`<h3>Sicherung wiederherstellen?</h3><p class="muted">Sicherung vom ${esc(new Date(d.datum).toLocaleDateString('de-CH'))}. Deine jetzigen Einträge auf diesem Gerät werden durch die Sicherung ersetzt.</p><button class="btn gold block" id="restYes">Ja, wiederherstellen</button>`);
 $('restYes').onclick=()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('kk2:')).forEach(k=>localStorage.removeItem(k));Object.entries(d.eintraege).forEach(([k,v])=>{if(k.startsWith('kk2:'))localStorage.setItem(k,v)})}catch(x){toast('Wiederherstellen ist hier nicht möglich');return}
  toast('Sicherung wiederhergestellt');setTimeout(()=>location.reload(),700)}};rd.readAsText(f);e.target.value=''};
// Rechtliches
$('privacy').onclick=()=>sheet(`<div class="eyebrow">Datenschutz</div><h3>Deine Daten gehören dir</h3>
<p class="muted small"><b>Wo deine Daten liegen:</b> In dieser Pilotversion bleiben alle Einträge (Energiewerte, Notizen, Antworten) ausschliesslich auf deinem Gerät. Es gibt kein Konto, keinen Server und keine Übertragung an die Anbieterin oder an Dritte.</p>
<p class="muted small"><b>Keine Auswertung, keine Werbung:</b> Die App verwendet keine Cookies zu Werbe- oder Analysezwecken und kein Tracking. Schriften und Bilder sind in der App enthalten, es werden keine externen Dienste geladen.</p>
<p class="muted small"><b>Team-Bereich:</b> In der Pilotversion sind alle Team-Zahlen Beispiele. Später sieht die Führung nur zusammengefasste Gruppenwerte ab 5 Check-ins, nie einzelne Einträge.</p>
<p class="muted small"><b>Deine Rechte:</b> Du kannst deine Daten jederzeit sichern («Meine Daten sichern») oder vollständig löschen («Alle Einträge löschen»). Wenn du die App vom Handy entfernst, werden auch alle Einträge gelöscht.</p>
<p class="muted small"><b>Kontakt:</b> Bei Fragen wende dich an die Person, die dich zur Pilotphase eingeladen hat.</p>
<p class="note">Es gilt das Schweizer Datenschutzgesetz (DSG). Stand: Dezember 2026, Pilotversion.</p>`);
$('imprint').onclick=()=>sheet(`<div class="eyebrow">Impressum</div><h3>Kraftkompass</h3>
<p class="muted small">Dies ist eine nicht öffentliche Pilotversion für ausgewählte Testpersonen. Das vollständige Impressum mit Anbieterin und Adresse erscheint mit dem offiziellen Start der App.</p>
<p class="muted small">Inhalte und Gestaltung urheberrechtlich geschützt. Alle Rechte vorbehalten.</p>
<p class="note">Der Kraftkompass begleitet dich und ersetzt keine ärztliche oder therapeutische Behandlung. Hilfe in schweren Momenten: Dargebotene Hand 143, Notruf 144.</p>`);

// Zugang anzeigen
const LICTXT={
 Gratis:['Kraft bewahren: Ankommen, Dein Weg und Wahrnehmen','Mein Fortschritt mit goldenem Faden','Persönliche Impulse aus den 13 Kapiteln'],
 Plus:['Alles aus Gratis','Level 2 Verstehen: deine leisen Signale und Muster','Level 3 Neu handeln: die freundliche Stimme','Level 4 Verbinden: Menschen, die dich tragen','Die 13 Kapitel, eines pro Woche, mit Übung und Notiz','Verankern: Vergleich mit deinem Startpunkt und Abschluss-Urkunde nach 13 Wochen'],
 Heimweg:['Alles aus Gratis','Der Heimweg in drei Stufen: Ankommen, Stabilisieren, Erproben','Dein Frühwarnplan und Sätze für den Wiedereinstieg','Der freundliche Wochenrückblick'],
 'Team digital':['Kraft bewahren in der Gratis-Version','Anonymer Team-Check-in jede Woche','Kapitel der Woche mit Frage fürs Team'],
 'Führung':['Alles aus Team digital','Team-Barometer mit leisen Signalen','Gesprächseinstiege für die Teamsitzung','15-Minuten-Teamimpulse zu jedem Kapitel'],
 'Demo (alles offen)':['Alle Bereiche zum Ansehen: Kraft bewahren, Heimweg, Team und Führung']};
function licSheet(){const n=L_().name;sheet(`<div class="eyebrow">Dein Zugang</div><h3>Kraftkompass ${esc(n)}</h3><p class="muted" style="margin:0 0 8px">Das ist für dich freigeschaltet:</p><ul class="list">${(LICTXT[n]||[]).map(x=>`<li><span class="ok">✓</span><span>${esc(x)}</span></li>`).join('')}</ul><p class="note">Deine bisherigen Einträge bleiben erhalten. Den Zugang wechselst du unter «Mehr».</p>`)}

// Start
function renderHome(){
 $('licBadge').textContent=L_().name.replace(' (alles offen)','');$('licBadge').onclick=licSheet;
 const h=new Date().getHours();$('greet').textContent=h<11?'Guten Morgen':h<17?'Guten Tag':'Guten Abend';
 const log=get('log',[]);const t=log.find(x=>x.d===today());
 $('quick').innerHTML=`<div class="label"><i></i>Dein Blick für heute</div>
  <div class="row" style="justify-content:space-between"><h3>${t?'Heute eingetragen':'Energie heute'}</h3><span class="big" id="qv">${t?t.v:5}</span></div>
  <div class="range"><input type="range" min="0" max="10" value="${t?t.v:5}" id="qr"></div>
  <div class="row" style="justify-content:space-between;margin-top:10px"><span class="small muted">0 leer · 10 voll</span><button class="btn gold" id="qs">${t?'Aktualisieren':'Eintragen'}</button></div>`;
 const r=$('qr');const up=()=>{$('qv').textContent=r.value;r.style.setProperty('--p',r.value*10+'%')};r.oninput=up;up();
 $('qs').onclick=()=>{saveLog(+r.value);toast('Eingetragen. Danke, dass du hinschaust.');renderHome()};
 const cards=[
  {k:'bewahren',img:'img/ich.jpg',t:'Kraft bewahren',s:'Kraftkompass Persönlich · Vorsorge, bevor der Körper Stopp sagt'},
  {k:'heimweg',img:'img/rueck.jpg',t:'Heimweg',s:'Kraftkompass Persönlich · Rückkehr nach einer Erschöpfung'},
  {k:'team',img:'img/team.jpg',t:'Team & Führung',s:'Kraftkompass Team · Hinschauen, bevor gute Leute gehen'}];
 $('areas').innerHTML=cards.map(c=>{const open=pathOpen(c.k);return `<div class="area" data-k="${c.k}"><img src="${c.img}" alt="" loading="lazy"><div class="shade"></div>${open?'':'<span class="lock">nicht freigeschaltet</span>'}<div class="txt"><h2>${c.t}</h2><p>${c.s}</p></div></div>`}).join('');
 renderTodo();
 const log2=get('log',[]);$('progSum').textContent=log2.length?log2.length+' Einträge · '+streak()+' Tag'+(streak()===1?'':'e')+' in Folge':'Dein Weg auf einen Blick';
 $('progBtn').onclick=()=>go({s:'progress'});
 document.querySelectorAll('.area').forEach(a=>a.onclick=()=>{const k=a.dataset.k;if(!pathOpen(k)){lockedSheet(k);return}go({s:'area',k})});
}
function saveLog(v,extra){const log=get('log',[]).filter(x=>x.d!==today());log.push(Object.assign({d:today(),v},extra||{}));log.sort((a,b)=>a.d<b.d?-1:1);set('log',log.slice(-90))}
function lockedSheet(k){sheet(`<h3>Noch nicht freigeschaltet</h3><p class="muted">${k==='heimweg'?'Der Heimweg ist Teil der Lizenz «Heimweg».':k==='team'||k==='fuehrung'?'Dieser Bereich gehört zur Team-Lizenz deines Unternehmens.':'Dieser Teil gehört zur Lizenz «Plus».'} In der Pilotversion kannst du unter «Mehr» den Code DEMO verwenden, um alles anzusehen.</p>`)}

// Bereich mit Pfad
function renderArea(k){
 const p=P[k];if(p.area==='persoenlich')set('lastP',k);
 const pair=p.area==='persoenlich'?['bewahren','heimweg']:['team','fuehrung'];
 $('areaTitle').textContent=p.eye;
 $('seg').innerHTML=pair.map(x=>`<button class="${x===k?'on':''}" data-k="${x}">${P[x].title}${pathOpen(x)?'':' 🔒'}</button>`).join('');
 $('seg').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!pathOpen(b.dataset.k)){lockedSheet(b.dataset.k);return}go({s:'area',k:b.dataset.k})});
 $('pathEye').textContent=p.eye;$('pathTitle').textContent=p.title;$('pathText').textContent=p.text;
 if(!pathOpen(k)){$('trail').innerHTML=`<div class="card"><p class="muted" style="margin:0">Dieser Weg ist mit deinem Zugang noch nicht freigeschaltet.</p></div>`}
 else $('trail').innerHTML=p.levels.map(id=>{const lv=L[id];const open=levelOpen(id);return `<div class="stop ${done(id)?'done':''} ${open?'':'locked'}" data-id="${id}"><div class="dot">${done(id)?'✓':lv.n}</div><div><h3>${lv.title}</h3><div class="sub">${lv.sub} · ${RHY[id]}</div></div><span class="tag">${open?lv.tag:'🔒 '+lv.tag}</span></div>`}).join('');
 $('trail').querySelectorAll('.stop').forEach(s=>s.onclick=()=>{const id=s.dataset.id;if(!levelOpen(id)){lockedSheet(L[id].path==='bewahren'?'plus':L[id].path);return}go({s:'level',k:id})});
 const sf=$('areaSafety');
 sf.innerHTML=p.safety?'Der Heimweg begleitet dich und ersetzt keine ärztliche oder therapeutische Behandlung. Sprich deine Schritte mit deiner Ärztin oder deinem Arzt ab. Geht es dir sehr schlecht: Dargebotene Hand <b>143</b>, Notruf <b>144</b>.':p.area==='team'?'Anonym: Die Führung sieht nur Gruppenwerte, erst ab 5 Check-ins und nie einzelne Einträge. Alle Zahlen in der Pilotversion sind Beispiele.':'Die App ersetzt keine ärztliche oder therapeutische Behandlung. In schweren Momenten: <b>143</b> oder <b>144</b>.';
}

// Level
const artFor={ankommen:'compass',weg:'gate',wahrnehmen:'glass',verstehen:'mosaic',handeln:'grass',verbinden:'net',verankern:'anchor',h1:'window',h2:'boat',h3:'bridge',h4:'markers',checkin:'light',kapitel:'lines',wochen:'lines',barometer:'sky',gespraech:'door',teamimpuls:'circle'};
let curId=null;
function paint(st){$('stage').innerHTML=ART[artFor[curId]](st||{})}
function renderLevel(id){
 curId=id;const lv=L[id];const p=P[lv.path];
 $('lvEye').textContent=p.title+' · '+(lv.n.length===1&&/\d/.test(lv.n)?(lv.path==='heimweg'?'Stufe ':'Level ')+lv.n:lv.sub);
 $('lvTitle').textContent=lv.title;$('lvRh').textContent=RHY[id];$('lvLb').textContent=lv.lb;$('lvTun').textContent=lv.tun;$('lvImp').textContent=lv.imp;
 $('lvWarum').textContent=lv.warum;$('lvNutzen').textContent=lv.nutzen;$('lvMerk').textContent='«'+lv.merk+'»';$('lvDeep').textContent=lv.deep;
 $('lvSafety').hidden=lv.path!=='heimweg';
 $('lvSafety').innerHTML='Der Heimweg ersetzt keine ärztliche oder therapeutische Behandlung. In schweren Momenten: Hausärztin oder Hausarzt, Dargebotene Hand <b>143</b>, Notruf <b>144</b>.';
 $('lvBack').onclick=()=>go({s:'area',k:lv.path});
 $('doneBtn').textContent=done(id)?'Abgeschlossen ✓ · nochmals bestätigen':'Level abschliessen';
 $('doneBtn').onclick=()=>{markDone(id);toast('Schön. Ein Schritt mehr auf deinem Weg.');$('doneBtn').textContent='Abgeschlossen ✓';confetti()};
 const list=p.levels;const nx=list[list.indexOf(id)+1];
 $('nextLink').textContent=nx?'Weiter zu: '+L[nx].title+' →':'Zurück zur Übersicht →';
 $('nextLink').onclick=()=>nx&&levelOpen(nx)?go({s:'level',k:nx}):go({s:'area',k:lv.path});
 $('saveCard').onclick=()=>saveCard(lv,curMerk||lv.merk);
 $('deepBtn').onclick=()=>sheet('<h3>Klarheitsgespräch</h3><p class="muted">Ein kostenloses, persönliches Online-Gespräch von 30 Minuten: Wo stehst du, was brauchst du, welcher nächste Schritt passt zu dir?</p><p class="muted">In der Pilotversion wird die Anfrage beim offiziellen Start freigeschaltet.</p>');
 curMerk=null;$('lvImpL').innerHTML='<i></i>Impuls für jetzt';
 TOOLS[id]?TOOLS[id]():($('tool').innerHTML='',paint({}));
 refreshPersonal(id,true);
}
let curMerk=null;
function refreshPersonal(id,quiet){
 const lv=L[id];const r=KK.personal(id,get);if(!r)return;
 const put=(el,txt)=>{if(!txt)return;const e=$(el);if(e.textContent===txt)return;e.textContent=txt;if(!quiet){e.classList.remove('fresh');void e.offsetWidth;e.classList.add('fresh')}};
 $('lvImpL').innerHTML='<i></i>'+(r.lead?'Impuls zum Thema «'+esc(r.ch)+'»':'Impuls für dich')+'<span class="forYou">'+(r.lead?'Führung':'Kapitel '+r.n+' · '+esc(r.ch))+'</span>';
 put('lvImp',r.imp);put('lvWarum',r.warum);if(r.nutzen)put('lvNutzen',r.nutzen);
 curMerk=r.merk;put('lvMerk','«'+r.merk+'»');
 if(r.br)put('lvDeep',r.br);
}

// Heute dran
function lastDate(arr){return arr.length?arr[arr.length-1].d:null}
const daysSince=d=>d?Math.floor((new Date(today())-new Date(d))/864e5):999;
function renderTodo(){const items=[];
 if(!get('start',null))items.push(['ankommen','A','Ankommen','Dein Startpunkt · einmalig, 2 Minuten']);
 if(!done('weg'))items.push(['weg','0','Dein Weg','Wie Wahrnehmung entsteht · einmalig']);
 if(levelOpen('handeln')&&get('kind',[]).length)items.push(['handeln','3','Dein freundlicher Satz','Heute dreimal sagen: «'+get('kind',[]).slice(-1)[0].slice(0,40)+'»']);
 if(levelOpen('verstehen')&&daysSince(get('sigDate',null))>6&&get('log',[]).length>=5)items.push(['verstehen','2','Verstehen','Wochenblick auf deine Signale']);
 if(pathOpen('heimweg')){if(!get('hw1',[]).some(x=>x.d===today()))items.push(['h1','1','Heimweg · Ankommen','Energie-Konto morgens und abends']);if(get('hw1',[]).length>=3&&daysSince(lastDate(get('hw4',[])))>6)items.push(['h4','V','Freundlicher Rückblick','Einmal pro Woche'])}
 if(pathOpen('team')&&daysSince(lastDate(get('team',[])))>6)items.push(['checkin','1','Team-Check-in','Anonym · 30 Sekunden']);
 $('todo').innerHTML=items.length?'<div class="label"><i></i>Heute dran</div>'+items.slice(0,4).map(i=>`<div class="item" data-id="${i[0]}"><span class="ic">${i[1]}</span><span><b>${esc(i[2])}</b><span class="s">${esc(i[3])}</span></span></div>`).join(''):'<div class="label"><i></i>Heute dran</div><div class="item" style="cursor:default"><span class="ic">✓</span><span><b>Alles erledigt für heute</b><span class="s">Gönn dir etwas, das dein Glas füllt.</span></span></div>';
 $('todo').querySelectorAll('[data-id]').forEach(e=>e.onclick=()=>{const id=e.dataset.id;if(id==='wahrnehmen'&&false)return;go({s:'level',k:id})});
}
function streak(){const ds=new Set(get('log',[]).map(x=>x.d));let n=0;let d=new Date(today());if(!ds.has(today()))d.setDate(d.getDate()-1);while(ds.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n}
// Mein Fortschritt
function renderProgress(){
 const log=get('log',[]);const s=get('start',null);const last=log[log.length-1];const L14=log.slice(-14);
 const avg=a=>a.length?(a.reduce((x,y)=>x+y.v,0)/a.length):null;const a7=avg(log.slice(-7));const prev7=avg(log.slice(-14,-7));
 const best=log.slice(-30).filter(x=>x.plus).reduce((b,x)=>!b||x.v>b.v?x:b,null);
 const dn=get('done',{});const cnt=p=>P[p].levels.filter(id=>dn[id]).length;
 let html=`<div class="hello" style="padding-top:8px"><div class="eyebrow">Dein Weg</div><h1>${log.length?'Du schaust hin. Das wirkt.':'Dein Weg beginnt mit einem Blick.'}</h1></div>`;
 html+=`<div class="wrap"><div class="stats"><div class="stat"><span class="big">${log.length}</span><span class="small muted">Einträge</span></div><div class="stat"><span class="big">${streak()}</span><span class="small muted">Tage in Folge</span></div><div class="stat"><span class="big">${a7!=null?a7.toFixed(1):'–'}</span><span class="small muted">Ø 7 Tage</span></div></div></div>`;
 if(s){const nowV=last?last.v:s.v;const diff=nowV-s.v;html+=`<div class="sec"><div class="card"><div class="label"><i></i>Startpunkt und heute</div><div class="row" style="justify-content:space-around;text-align:center"><div><div class="big" style="color:var(--muted)">${s.v}</div><div class="small muted">Start ${s.d.split('-').reverse().slice(0,2).join('.')}.</div></div><svg width="70" height="30" viewBox="0 0 70 30"><path d="M4 22 Q35 ${diff>=0?-6:40} 66 ${diff>=0?8:22}" fill="none" stroke="#C9A96E" stroke-width="2.5" class="draw" style="--len:90"/></svg><div><div class="big">${nowV}</div><div class="small muted">zuletzt</div></div></div><p class="note" style="text-align:center">${diff>0?'Dein Glas ist voller als am Anfang. Was davon möchtest du beibehalten?':diff<0?'Dein Glas ist gerade leerer als am Anfang. Das ist ein wichtiges Signal, kein Versagen. Sei heute besonders freundlich mit dir.':'Du hältst deine Energie stabil. Auch das ist ein Erfolg.'}</p></div></div>`}
 if(L14.length>=2){const W=300,H=100,st=W/(L14.length-1);const pts=L14.map((x,i)=>[10+i*st,H-x.v*8.5+5]);html+=`<div class="sec"><div class="card"><div class="label"><i></i>Dein goldener Faden · ${L14.length} Tage</div><svg viewBox="0 0 320 110" style="width:100%"><path d="M10 ${H-5*8.5+5} H310" stroke="#E4D9C6" stroke-dasharray="3 5"/><path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#C9A96E" stroke-width="2.5" class="draw" style="--len:800"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#A3824F"/>`).join('')}</svg>${prev7!=null&&a7!=null?`<p class="note">Diese Woche Ø ${a7.toFixed(1)}, Woche davor Ø ${prev7.toFixed(1)}.</p>`:''}</div></div>`}
 if(best&&best.plus)html+=`<div class="sec"><div class="impuls"><div class="label"><i></i>Was dir guttut</div><p>An deinem stärksten Tag (${best.v} von 10) hat dir das Kraft gegeben: <b>${esc(best.plus)}</b>. Was davon kannst du diese Woche wiederholen?</p></div></div>`;
 html+=`<div class="sec"><div class="card"><div class="label"><i></i>Deine Stationen</div><ul class="list"><li><span>Kraft bewahren</span><span class="ok" style="margin-left:auto">${cnt('bewahren')} von ${P.bewahren.levels.length}</span></li>${pathOpen('heimweg')?`<li><span>Heimweg</span><span class="ok" style="margin-left:auto">${cnt('heimweg')} von 4 · ${get('hw1',[]).length} ${get('hw1',[]).length===1?'Tag':'Tage'} eingetragen</span></li>`:''}${pathOpen('team')?`<li><span>Team</span><span class="ok" style="margin-left:auto">${get('team',[]).length} Check-ins</span></li>`:''}</ul></div></div>`;
 if(log.length>=7&&!levelOpen('verstehen'))html+=`<div class="sec"><div class="merk" style="text-align:left"><div class="glow"></div><div class="eyebrow">Dein nächster Schritt</div><p style="color:var(--sand);margin:8px 0 14px">Du hast eine ganze Woche hingeschaut. In Level 2 «Verstehen» zeigen wir dir die Muster hinter deinen Einträgen und deine persönlichen frühen Signale.</p><button class="btn ghost" id="toPlus">Mehr über Plus erfahren</button></div></div>`;
 else if(log.length<7)html+=`<div class="sec"><p class="note" style="text-align:center">Noch ${7-log.length} Einträge bis zu deinem ersten Wochenblick.</p></div>`;
 if(log.length>=14)html+=`<div class="sec"><button class="btn gold block" id="bilanz">Meine 2-Wochen-Bilanz als Karte speichern</button></div>`;
 html+='<div style="height:20px"></div>';
 $('prog').innerHTML=html;
 const tp=$('toPlus');if(tp)tp.onclick=()=>sheet('<h3>Kraftkompass Plus</h3><p class="muted">Mit Plus öffnen sich die Levels Verstehen, Neu handeln, Verbinden und Verankern sowie die 13 Kapitel, eines pro Woche. Deine bisherigen Einträge bleiben erhalten.</p><p class="muted small">In der Pilotversion ist Plus mit dem Code PLUS oder DEMO zugänglich.</p>');
 const bl=$('bilanz');if(bl)bl.onclick=()=>saveCard({path:'bewahren',title:'Meine 2 Wochen'},'14 Tage hingeschaut. Ø '+avg(L14).toFixed(1)+' von 10. Ich bleibe dran.');
}

// Kleine Feier
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('div');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:70';for(let i=0;i<26;i++){const s=document.createElement('i');const x=50+(Math.random()*40-20),d=Math.random()*.4;s.style.cssText=`position:absolute;left:${x}%;top:62%;width:7px;height:7px;border-radius:50%;background:${['#C9A96E','#DFC08A','#A3824F','#EFE2C6'][i%4]};transition:all 1.4s cubic-bezier(.1,.7,.3,1) ${d}s;opacity:1`;c.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.transform=`translate(${(Math.random()*260-130)}px,${-(120+Math.random()*260)}px)`;s.style.opacity=0}))}document.body.appendChild(c);setTimeout(()=>c.remove(),2200)}

// Werkzeuge pro Level
const T=html=>{$('tool').innerHTML=html};
const rangeUI=(id,v,lab)=>`<div class="row" style="justify-content:space-between;margin-top:12px"><span class="small muted">${lab}</span><span class="big" id="${id}v">${v}</span></div><div class="range"><input type="range" min="0" max="10" value="${v}" id="${id}"></div>`;
function bindRange(id,cb){const r=$(id);const up=()=>{$(id+'v').textContent=r.value;r.style.setProperty('--p',r.value*10+'%');cb&&cb(+r.value)};r.oninput=up;up();return r}
function chips(id,items,sel,multi){return `<div class="chips" id="${id}">${items.map(x=>`<button class="chip ${((multi?sel:[sel])||[]).includes(x)?'on':''}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}
function bindChips(id,multi,cb){const box=$(id);box.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{if(!multi)box.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));c.classList.toggle('on');cb&&cb([...box.querySelectorAll('.chip.on')].map(x=>x.dataset.v))})}
const TOOLS={
 ankommen(){const s=get('start',null);
  T(`${rangeUI('a1',s?s.v:5,'Wie geht es dir gerade?')}<div class="field"><span>Was kostet dich im Moment am meisten Kraft?</span>${chips('a2',KK.COSTS,s?s.c:[],true)}</div><label class="field"><span>Was wünschst du dir in 13 Wochen?</span><textarea id="a3" placeholder="Zum Beispiel: Ich möchte wieder mit Freude in den Tag starten.">${s?esc(s.w):''}</textarea></label><button class="btn gold block" id="a4" style="margin-top:14px">${s?'Startpunkt aktualisieren':'Startpunkt speichern'}</button>${s?`<p class="note">Gespeichert am ${s.d.split('-').reverse().join('.')}</p>`:''}`);
  bindRange('a1');bindChips('a2',true);paint({calm:!!s});
  $('a4').onclick=()=>{const c=[...$('a2').querySelectorAll('.chip.on')].map(x=>x.dataset.v);set('start',{v:+$('a1').value,c,w:$('a3').value,d:(s&&s.d)||today()});paint({calm:true});toast('Dein Startpunkt ist gespeichert.')}},
 weg(){let lit=get('senses',[]);const names=['Sehen','Hören','Riechen','Schmecken','Fühlen'];
  const draw=()=>{T(`<div class="chips" style="margin-top:12px">${names.map((n,i)=>`<button class="chip ${lit.includes(i)?'on':''}" data-i="${i}">${n}</button>`).join('')}</div><p class="note">${lit.length>=5?'Alle fünf Sinne sind wach. Spürst du, wie viel mehr da ist, als du sonst bemerkst?':'Noch '+(5-lit.length)+' Sinn'+(5-lit.length===1?'':'e')+' bis sich das Tor öffnet.'}</p>`);
   $('tool').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{const i=+c.dataset.i;lit=lit.includes(i)?lit.filter(x=>x!==i):[...lit,i];set('senses',lit);paint({lit});draw()})};
  draw();paint({lit})},
 wahrnehmen(){const log=get('log',[]);const t=log.find(x=>x.d===today())||{};
  T(`${rangeUI('w1',t.v??5,'Energie heute')}<label class="field"><span>Was hat dir heute Kraft gegeben?</span><input type="text" id="w2" value="${esc(t.plus||'')}" placeholder="z. B. Spaziergang, gutes Gespräch"></label><label class="field"><span>Was hat dich Kraft gekostet?</span><input type="text" id="w3" value="${esc(t.minus||'')}" placeholder="z. B. lange Sitzung, wenig Schlaf"></label><button class="btn gold block" id="w4" style="margin-top:14px">Eintragen</button><div id="w5"></div>`);
  bindRange('w1',v=>paint({v}));
  const chart=()=>{const L2=get('log',[]).slice(-14);if(L2.length<2){$('w5').innerHTML='<p class="note">Ab zwei Einträgen erscheint hier dein goldener Faden der letzten 14 Tage.</p>';return}
   const W=300,H=90,step=W/(L2.length-1);const pts=L2.map((x,i)=>[i*step+10,H-x.v*8+5]);
   $('w5').innerHTML=`<div class="label" style="margin-top:16px"><i></i>Deine letzten ${L2.length} Einträge</div><svg viewBox="0 0 320 100" style="width:100%"><path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#C9A96E" stroke-width="2.5" class="draw" style="--len:700"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#A3824F"/>`).join('')}</svg>`};
  chart();
  $('w4').onclick=()=>{saveLog(+$('w1').value,{plus:$('w2').value,minus:$('w3').value});chart();toast('Eingetragen. Ein Blick am Tag. Für dich.');
   const l=get('log',[]).slice(-4);if(l.length>=4&&l.every((x,i)=>i===0||x.v<=l[i-1].v)&&l[3].v<l[0].v)setTimeout(()=>sheet('<h3>Dein Faden sinkt</h3><p class="muted">Deine Energie ist in den letzten Einträgen gesunken. Das ist ein wertvolles Signal. Magst du dir heute bewusst etwas Gutes tun, oder in einem kostenlosen Klarheitsgespräch hinschauen, was gerade los ist?</p>'),900)}},
 verstehen(){let sel=get('signals',[]);const log=get('log',[]);const avg=log.length?(log.slice(-7).reduce((a,x)=>a+x.v,0)/Math.min(7,log.length)).toFixed(1):null;
  T(`${avg?`<p class="note" style="margin-top:6px">Durchschnitt deiner letzten Einträge: <b>${avg} von 10</b></p>`:''}<div class="field"><span>Was trifft diese Woche zu?</span>${chips('v1',KK.SIGNALS,sel,true)}</div><label class="field"><span>Mein Signal, das immer zuerst kommt</span><input type="text" id="v2" value="${esc(get('firstSignal',''))}" placeholder="z. B. Ich lasse die Mittagspause ausfallen"></label><button class="btn gold block" id="v3" style="margin-top:14px">Speichern</button>`);
  bindChips('v1',true,v=>{sel=v;set('signals',v);paint({n:v.length})});paint({n:sel.length});
  $('v3').onclick=()=>{set('firstSignal',$('v2').value);set('sigDate',today());toast('Dein persönlicher Wecker ist gespeichert.')}},
 handeln(){const list=get('kind',[]);
  const sugg=h=>{const base=['Ich bin gerade müde, und das ist verständlich. Ich darf Schritt für Schritt gehen.','Ich gebe mein Bestes, und das genügt für heute.','Fehler gehören zum Lernen. Ich darf es beim nächsten Mal anders machen.','Ich bin wertvoll, auch wenn ich nicht alles schaffe.'];return base[(h.length)%base.length]};
  const draw=()=>{const l=get('kind',[]);T(`<label class="field"><span>Ein harter Satz, den ich oft über mich denke</span><input type="text" id="k1" placeholder="z. B. Ich bin einfach zu langsam."></label><label class="field"><span>So würde ich mit einer guten Freundin sprechen</span><textarea id="k2" placeholder="Mein freundlicher Satz"></textarea></label><div class="row" style="margin-top:12px"><button class="btn ghost" id="k3">Vorschlag</button><button class="btn gold" id="k4" style="flex:1">Freundlich speichern</button></div>${l.length?`<div class="label" style="margin-top:18px"><i></i>Meine freundlichen Sätze</div><ul class="list">${l.map((x,i)=>`<li><span>«${esc(x)}»</span><button class="x" data-i="${i}" aria-label="Entfernen">×</button></li>`).join('')}</ul>`:''}`);
   $('k3').onclick=()=>{$('k2').value=sugg($('k1').value)};
   $('k4').onclick=()=>{const v=$('k2').value.trim();if(!v){toast('Schreib zuerst deinen freundlichen Satz.');return}const l2=get('kind',[]);l2.push(v);set('kind',l2);paint({n:l2.length});draw();toast('Der Pfad im Gras wird breiter.')};
   $('tool').querySelectorAll('.x').forEach(b=>b.onclick=()=>{const l2=get('kind',[]);l2.splice(+b.dataset.i,1);set('kind',l2);paint({n:l2.length});draw()})};
  draw();paint({n:list.length})},
 verbinden(){const draw=()=>{const pp=get('people',[]);T(`<ul class="list">${pp.map((p,i)=>`<li><div><b>${esc(p.n)}</b><div class="small muted">${esc(p.i||'')} ${p.c?'· '+p.c+'× gepflegt':''}</div></div><button class="btn ghost" data-c="${i}" style="margin-left:auto;padding:8px 12px;font-size:13px">Kontakt gepflegt</button><button class="x" data-i="${i}" aria-label="Entfernen">×</button></li>`).join('')}</ul>${pp.length<5?`<label class="field"><span>Name</span><input type="text" id="p1" placeholder="z. B. Sandra"></label><label class="field"><span>Kleine Idee, wie ich in Kontakt bleibe</span><input type="text" id="p2" placeholder="z. B. ein Foto vom Spaziergang schicken"></label><button class="btn gold block" id="p3" style="margin-top:14px">Hinzufügen</button>`:'<p class="note">Fünf Menschen, die dich tragen. Wunderbar.</p>'}`);
   paint({p:pp});
   const add=$('p3');if(add)add.onclick=()=>{const n=$('p1').value.trim();if(!n)return;const l=get('people',[]);l.push({n,i:$('p2').value.trim(),c:0});set('people',l);draw()};
   $('tool').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const l=get('people',[]);l[+b.dataset.c].c=(l[+b.dataset.c].c||0)+1;set('people',l);draw();toast('Ein Faden leuchtet heller.')});
   $('tool').querySelectorAll('.x').forEach(b=>b.onclick=()=>{const l=get('people',[]);l.splice(+b.dataset.i,1);set('people',l);draw()})};draw()},
 verankern(){const s=get('start',null);const now=get('now',null);const weeks=s?Math.floor((Date.now()-new Date(s.d))/6048e5):0;
  T(`${s?`<p class="note" style="margin-top:6px">Dein Startpunkt: <b>${s.v} von 10</b> am ${s.d.split('-').reverse().join('.')}</p>`:'<p class="note">Setze zuerst deinen Startpunkt bei «Ankommen».</p>'}${rangeUI('n1',now?now.v:(s?s.v:5),'Wie geht es dir heute?')}<label class="field"><span>Darauf bin ich stolz</span><textarea id="n2">${now?esc(now.p):''}</textarea></label><button class="btn gold block" id="n3" style="margin-top:14px">Heute einschätzen</button>
   <div class="card" style="margin-top:16px;text-align:center;background:linear-gradient(135deg,#FBF4E4,#F3E4C4)"><div class="eyebrow">Abschluss-Urkunde</div><h3 style="margin-top:6px">Dein Weg zu mehr Energie</h3><p class="small muted" style="margin:6px 0 0">${weeks>=13?'Deine Urkunde ist bereit. Herzlichen Glückwunsch!':'Öffnet sich in Woche 13 · du bist in Woche '+Math.min(13,weeks+1)}</p></div>`);
  bindRange('n1',v=>paint({a:s?s.v:null,b:v}));
  $('n3').onclick=()=>{set('now',{v:+$('n1').value,p:$('n2').value,d:today()});paint({a:s?s.v:null,b:+$('n1').value});toast('Gespeichert. Du gehst weiter.')}},
 h1(){const H=get('hw1',[]);const t=H.find(x=>x.d===today())||{};
  T(`${rangeUI('m1',t.m??5,'Am Morgen: Wie voll ist dein Konto?')}${rangeUI('m2',t.e??5,'Am Abend: Wie voll ist es jetzt?')}<label class="field"><span>Was hat dein Konto heute gefüllt?</span><input type="text" id="m3" value="${esc(t.f||'')}" placeholder="z. B. Ruhe am Morgen, kurzer Spaziergang"></label><label class="field"><span>Was hat Energie gekostet?</span><input type="text" id="m4" value="${esc(t.k||'')}"></label><button class="btn gold block" id="m5" style="margin-top:14px">Eintragen</button><p class="note">${H.length} Tag${H.length===1?'':'e'} eingetragen. Das Licht im Fenster wird mit jedem Eintrag wärmer.</p>`);
  bindRange('m1');bindRange('m2');paint({w:Math.min(1,H.length/10)});
  $('m5').onclick=()=>{const l=get('hw1',[]).filter(x=>x.d!==today());l.push({d:today(),m:+$('m1').value,e:+$('m2').value,f:$('m3').value,k:$('m4').value});set('hw1',l.slice(-90));TOOLS.h1();toast('Ankommen ist schon ein Schritt.')}},
 h2(){const st=get('hw2',{r:[],s:'',h:'',w:''});const R=['Ich stehe ungefähr zur gleichen Zeit auf','Ich mache bewusst Pausen','Ich bewege mich ein wenig','Ich gönne mir Ruhe am Abend'];
  const count=()=>st.r.length+(st.s?1:0)+(st.h?1:0)+(st.w?1:0);
  T(`<div class="field"><span>Mein Tagesrhythmus</span>${chips('r1',R,st.r,true)}</div><div class="label" style="margin-top:18px"><i></i>Mein Frühwarnplan</div><label class="field"><span>Meine frühen Signale</span><textarea id="r2" placeholder="z. B. Ich schlafe schlechter und sage Treffen ab.">${esc(st.s)}</textarea></label><label class="field"><span>Was mir dann hilft</span><textarea id="r3" placeholder="z. B. Einen Tag ohne Termine, Natur, früher ins Bett.">${esc(st.h)}</textarea></label><label class="field"><span>Wen ich anrufe</span><input type="text" id="r4" value="${esc(st.w)}" placeholder="z. B. eine gute Freundin, meine Hausärztin"></label><button class="btn gold block" id="r5" style="margin-top:14px">Plan speichern</button>`);
  bindChips('r1',true,v=>{st.r=v;set('hw2',st);paint({k:count()})});paint({k:count()});
  $('r5').onclick=()=>{st.s=$('r2').value.trim();st.h=$('r3').value.trim();st.w=$('r4').value.trim();set('hw2',st);paint({k:count()});toast('Dein Plan hält dich, wenn die Wellen kommen.')}},
 h3(){const draw=()=>{const st=get('hw3',{steps:[],lim:''});const tried=st.steps.filter(x=>x.t).length;
   T(`<div class="label" style="margin-top:12px"><i></i>Meine kleinen Schritte</div><ul class="list">${st.steps.map((s,i)=>`<li><span style="${s.t?'':'opacity:.8'}">${s.t?'✓ ':''}${esc(s.n)}</span>${s.t?'':`<button class="btn ghost" data-t="${i}" style="margin-left:auto;padding:8px 12px;font-size:13px">Erprobt</button>`}<button class="x" data-i="${i}" aria-label="Entfernen">×</button></li>`).join('')}</ul><div class="row" style="margin-top:10px"><input type="text" id="s1" placeholder="z. B. 20 Minuten Mails lesen" style="flex:1"><button class="btn gold" id="s2">Dazu</button></div>
   <div class="label" style="margin-top:20px"><i></i>Mein wichtigster Grenzsatz</div>${chips('s3',KK.LIMITS,st.lim,false)}<label class="field"><span>Oder in meinen Worten</span><input type="text" id="s4" value="${KK.LIMITS.includes(st.lim)?'':esc(st.lim)}"></label><button class="btn ghost block" id="s5" style="margin-top:12px">Grenzsatz speichern</button>`);
   paint({n:tried});
   $('s2').onclick=()=>{const v=$('s1').value.trim();if(!v)return;st.steps.push({n:v,t:false});set('hw3',st);draw()};
   $('tool').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{st.steps[+b.dataset.t].t=true;set('hw3',st);draw();toast('Ein neuer Stein trägt dich.')});
   $('tool').querySelectorAll('.x').forEach(b=>b.onclick=()=>{st.steps.splice(+b.dataset.i,1);set('hw3',st);draw()});
   bindChips('s3',false,v=>{st.lim=v[0]||'';set('hw3',st)});
   $('s5').onclick=()=>{const own=$('s4').value.trim();if(own)st.lim=own;set('hw3',st);toast('Grenzsatz gespeichert. Lies ihn heute einmal laut.')}};draw()},
 h4(){const R=get('hw4',[]);
  T(`<label class="field"><span>Was ist mir diese Woche gelungen, auch wenn es klein war?</span><textarea id="b1"></textarea></label><label class="field"><span>Wofür bin ich dankbar?</span><textarea id="b2"></textarea></label><label class="field"><span>Was gönne ich mir nächste Woche?</span><input type="text" id="b3"></label><button class="btn gold block" id="b4" style="margin-top:14px">Rückblick speichern</button>${R.length?`<div class="label" style="margin-top:18px"><i></i>Meine Markierungen</div><ul class="list">${R.slice().reverse().map(x=>`<li><span><b>${x.d.split('-').reverse().join('.')}</b> · ${esc(x.g)}</span></li>`).join('')}</ul>`:''}`);
  paint({n:R.length});
  $('b4').onclick=()=>{const g=$('b1').value.trim();if(!g){toast('Eine kleine Sache genügt.');return}const l=get('hw4',[]);l.push({d:today(),g,t:$('b2').value,n:$('b3').value});set('hw4',l);TOOLS.h4();toast('Eine goldene Markierung mehr.')}},
 checkin(){let c=null;T(`${rangeUI('c1',5,'Meine Energie diese Woche')}<div class="field"><span>Was kostet dich am meisten Kraft?</span>${chips('c2',KK.COSTS,[],false)}</div><button class="btn gold block" id="c3" style="margin-top:14px">Anonym absenden</button><p class="note">Niemand sieht deinen einzelnen Eintrag. Die Führung sieht nur Gruppenwerte ab 5 Check-ins.</p>`);
  bindRange('c1');bindChips('c2',false,v=>{c=v[0]});paint({});
  $('c3').onclick=()=>{const l=get('team',[]);l.push({d:today(),v:+$('c1').value,c});set('team',l);paint({sent:true});toast('Danke. Ehrlich hinschauen schützt uns alle.')}},
 kapitel(){const s=get('teamStart',null)||(set('teamStart',today()),today());const wk=Math.min(12,Math.floor((Date.now()-new Date(s))/6048e5));let k=get('kapSel',wk);const open=lic==='DEMO'?12:wk;
  const draw=()=>{const K=KK.KAP[k];T(`<div class="chips" style="margin-top:12px">${KK.KAP.map((x,i)=>`<button class="chip ${i===k?'on':''}" data-k="${i}" ${i>open?'disabled style="opacity:.4"':''}>${i+1}</button>`).join('')}</div><h3 style="margin-top:16px">${esc(K[0])}</h3><p style="margin:6px 0 0;font-family:var(--serif);font-size:20px;font-style:italic;color:var(--gold3)">${esc(K[1])}</p><div class="label" style="margin-top:14px"><i></i>Übung für den Alltag</div><p style="margin:0">${esc(K[2])}</p><div class="label" style="margin-top:14px"><i></i>Frage fürs Team</div><p style="margin:0">${esc(K[3])}</p>${open<12?`<p class="note">Jede Woche öffnet sich ein neues Kapitel.</p>`:''}`);
   paint({k});$('tool').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{if(c.disabled)return;k=+c.dataset.k;set('kapSel',k);draw()})};draw()},
 wochen(){const s=get('plusStart',null)||(set('plusStart',today()),today());const wk=Math.min(12,Math.floor((Date.now()-new Date(s))/6048e5));let k=Math.min(get('wochSel',wk),12);const open=lic==='DEMO'?12:wk;
  const draw=()=>{const K=KK.KAP[k];const notes=get('wochNotes',{});T(`<div class="chips" style="margin-top:12px">${KK.KAP.map((x,i)=>`<button class="chip ${i===k?'on':''}" data-k="${i}" ${i>open?'disabled style="opacity:.4"':''}>${i+1}</button>`).join('')}</div><h3 style="margin-top:16px">Kapitel ${k+1} · ${esc(K[0])}</h3><p style="margin:6px 0 0;font-family:var(--serif);font-size:20px;font-style:italic;color:var(--gold3)">${esc(K[1])}</p><div class="label" style="margin-top:14px"><i></i>Übung für den Alltag</div><p style="margin:0">${esc(K[2])}</p><label class="field"><span>Meine Notiz zu diesem Kapitel</span><textarea id="wn">${esc(notes[k]||'')}</textarea></label><button class="btn gold block" id="ws" style="margin-top:12px">Notiz speichern</button>${open<12?`<p class="note">Kapitel ${open+2} öffnet sich nächste Woche.</p>`:''}`);
   paint({k});$('tool').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{if(c.disabled)return;k=+c.dataset.k;set('wochSel',k);draw()});
   $('ws').onclick=()=>{const n=get('wochNotes',{});n[k]=$('wn').value;set('wochNotes',n);toast('Notiz gespeichert.')}};draw()},
 barometer(){const B=KK.BARO;const w=B.w;const last=w[w.length-1];const sig=w.slice(-3).every((x,i,a)=>i===0||x<a[i-1]);
  const W=300,H=110,pts=w.map((v,i)=>[10+i*(W/(w.length-1)),H-(v-3)*16]);
  T(`<p class="note" style="margin-top:6px">${esc(B.team)} (Beispiel)</p><div class="label" style="margin-top:12px"><i></i>Energie im Team, letzte 8 Wochen</div><svg viewBox="0 0 320 120" style="width:100%"><path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#C9A96E" stroke-width="2.5" class="draw" style="--len:600"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===pts.length-1?5:3.5}" fill="${i===pts.length-1?'#A3824F':'#C9A96E'}"/>`).join('')}<text x="${pts[pts.length-1][0]-4}" y="${pts[pts.length-1][1]-12}" text-anchor="end" font-size="12" fill="#A3824F">${last}</text></svg>
   ${sig?`<div class="impuls" style="margin-top:10px;padding:14px"><p style="font-size:15px"><b>Leises Signal:</b> Die Energie sinkt seit drei Wochen, und «Keine Pausen» wird am häufigsten genannt.</p></div>`:''}
   <div class="label" style="margin-top:16px"><i></i>Was am meisten Kraft kostet</div>${B.cost.map(([n,p])=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:14px"><span>${n}</span><span class="muted">${p} %</span></div><div style="height:8px;border-radius:9px;background:#E9DFCC;overflow:hidden"><div style="height:100%;width:${p}%;background:linear-gradient(90deg,#A3824F,#DFC08A);border-radius:9px"></div></div></div>`).join('')}`);
  paint({v:last,sig})},
 gespraech(){let th=get('talkTheme','Keine Pausen');const o=get('talkDone',0);
  const draw=()=>{T(`<div class="field"><span>Was kostet im Team gerade am meisten Kraft?</span>${chips('g1',Object.keys(KK.TALK),th,false)}</div><div class="card" style="margin-top:14px;background:#fff"><div class="label"><i></i>Dein Einstieg</div><p style="margin:0;font-family:var(--serif);font-size:21px;line-height:1.35">${KK.TALK[th]}</p></div><button class="btn gold block" id="g2" style="margin-top:14px">In der Sitzung angesprochen</button><p class="note">${get('talkDone',0)}× angesprochen. Mit jedem offenen Wort öffnet sich die Tür ein Stück weiter.</p>`);
   bindChips('g1',false,v=>{if(v[0]){th=v[0];set('talkTheme',th);draw()}});
   $('g2').onclick=()=>{const n=get('talkDone',0)+1;set('talkDone',n);paint({o:Math.min(1,n/4)});draw();toast('Die Tür steht ein Stück weiter offen.')}};draw();paint({o:Math.min(1,o/4)})},
 teamimpuls(){let k=get('tiSel',0);const draw=()=>{const K=KK.KAP[k];const n=get('tiDone',[]).length;
   T(`<div class="chips" style="margin-top:12px">${KK.KAP.map((x,i)=>`<button class="chip ${i===k?'on':''}" data-k="${i}">${i+1}</button>`).join('')}</div><h3 style="margin-top:14px">${esc(K[0])}</h3>
   <ul class="list" style="margin-top:6px"><li><span><b>3 Min · Einstieg</b><br>${esc(K[1])}</span></li><li><span><b>2 Min · Stille</b><br>Lass die Frage wirken, bevor jemand antwortet.</span></li><li><span><b>7 Min · Austausch</b><br>${esc(K[3])}</span></li><li><span><b>3 Min · Kleine Vereinbarung</b><br>Was probieren wir bis zur nächsten Sitzung aus?</span></li></ul><button class="btn gold block" id="t2" style="margin-top:14px">Teamimpuls durchgeführt</button>`);
   paint({n});$('tool').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{k=+c.dataset.k;set('tiSel',k);draw()});
   $('t2').onclick=()=>{const d=get('tiDone',[]);if(!d.includes(k))d.push(k);set('tiDone',d);draw();toast('Das Licht in der Mitte wird heller.')}};draw()}
};

// Merksatz als Karte (Handy-Hintergrund)
async function saveCard(lv,merkText){
 try{await document.fonts.load('600 80px "Cormorant Garamond"')}catch(e){}
 const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const g=x.createRadialGradient(W/2,H*.32,40,W/2,H*.5,H*.8);g.addColorStop(0,'#5a4428');g.addColorStop(.55,'#2f2318');g.addColorStop(1,'#1c140e');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<900;i++){x.fillStyle=`rgba(239,226,198,${Math.random()*.05})`;x.fillRect(Math.random()*W,Math.random()*H,2,2)}
 x.strokeStyle='rgba(201,169,110,.55)';x.lineWidth=2;x.strokeRect(60,60,W-120,H-120);
 x.save();x.translate(W/2,520);x.strokeStyle='#C9A96E';x.lineWidth=3;x.beginPath();x.arc(0,0,90,0,Math.PI*2);x.stroke();x.fillStyle='#DFC08A';x.beginPath();x.moveTo(0,-70);x.lineTo(16,0);x.lineTo(0,70);x.lineTo(-16,0);x.closePath();x.fill();x.restore();
 x.fillStyle='#C9A96E';x.font='600 30px Inter, sans-serif';x.textAlign='center';x.fillText((P[lv.path].title+' · '+lv.title).toUpperCase(),W/2,720);
 x.fillStyle='#DFC08A';x.font='600 92px "Cormorant Garamond", Georgia, serif';
 const words=('«'+(merkText||lv.merk)+'»').split(' ');let line='',lines=[];words.forEach(w=>{const t=line?line+' '+w:w;if(x.measureText(t).width>W-220){lines.push(line);line=w}else line=t});lines.push(line);
 const y0=1000-(lines.length-1)*55;lines.forEach((l,i)=>x.fillText(l,W/2,y0+i*112));
 x.strokeStyle='#A3824F';x.lineWidth=2;x.beginPath();x.moveTo(W/2-80,y0+lines.length*112+10);x.lineTo(W/2+80,y0+lines.length*112+10);x.stroke();
 x.fillStyle='rgba(239,226,198,.7)';x.font='500 34px "Cormorant Garamond", Georgia, serif';x.fillText('Kraftkompass',W/2,H-140);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],'Kraftkompass-Merksatz.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Kraftkompass'});return}catch(e){if(e.name==='AbortError')return}}
 const url=URL.createObjectURL(blob);
 sheet(`<h3>Deine Merksatz-Karte</h3><p class="muted small">Tippe lange auf das Bild und wähle «Zu Fotos hinzufügen» oder «Bild speichern». Danach kannst du es als Hintergrund festlegen.</p><img src="${url}" alt="Merksatz-Karte"><a class="btn gold block" href="${url}" download="Kraftkompass-Merksatz.png">Herunterladen</a>`);
}

// Service Worker
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
// Start
function routeHash(){const h=(location.hash||'').slice(1).split('/');
 if(!lic)go({s:'login'},true);else if(h[0]==='level'&&L[h[1]]&&levelOpen(h[1]))go({s:'level',k:h[1]},true);else if(h[0]==='area'&&P[h[1]])go({s:'area',k:h[1]},true);else if(h[0]==='progress')go({s:'progress'},true);else if(h[0]==='more')go({s:'more'},true);else go({s:'home'},true)}
// Zurück-Taste (Android, Wischgeste): Blatt schliessen oder vorherige Seite zeigen
addEventListener('popstate',()=>{if(skipPop){skipPop=false;return}if($('sheet').classList.contains('on')){$('sheet').classList.remove('on');return}routeHash()});
routeHash();
})();
