
{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const V={hh:['Hip-Hop & RnB','#ff5fa2'],th:['Throwback','#ffd23f'],la:['Latin','#23d5b4'],sc:['Schlager','#ff8a3d'],li:['Live','#9d8cff'],sp:['Special','#f2ece9']};
const E=[
 ['2026-12-11','Throwback 2000er','th','22:00','16+ mit Muttizettel','VVK 8 €'],
 ['2026-12-12','Hip-Hop vs. Reggaeton','hh','22:00','18+','VVK 10 €'],
 ['2026-12-18','Ugly Pulli Party','sc','22:00','18+','mit Pulli 5 €'],
 ['2026-12-19','Noche Latina','la','22:00','18+','VVK 10 €'],
 ['2026-12-25','X-Mas Bash','sp','22:00','18+','VVK 12 €'],
 ['2026-12-26','Live: Hegau Kings','li','21:00','16+','VVK 15 €'],
 ['2026-12-31','Silvester im Eleven','sp','21:30','18+','VVK 25 €'],
 ['2027-01-08','Hip-Hop Classics','hh','22:00','18+','AK 10 €'],
 ['2027-01-09','Après-Ski Schlagernacht','sc','22:00','18+','VVK 10 €']
];
const SER=[['hh','Hip-Hop & RnB','Charts, Deutschrap, RnB-Klassiker. Zwei Floors, wenn es voll wird.','Jeden 2. Samstag'],['th','Throwback','2000er und 2010er, bei denen jeder mitsingt.','Jeden 2. Freitag'],['la','Noche Latina','Reggaeton, Dembow, Latin Pop. Mit Tanz-Crashkurs um 22:30.','Einmal im Monat'],['sc','Schlager & Party','Après-Ski, Malle-Hits und Kostüm-Abende.','Saisonal'],['li','Live','Coverbands und Newcomer aus der Region, danach DJ.','Einmal im Monat']];
const Q=[['Ab wie viel Jahren komme ich rein?','Grundsätzlich ab 18. Bei Partys mit 16+ brauchst du einen ausgefüllten Muttizettel und eine Begleitperson ab 18.'],['Gibt es einen Dresscode?','Kein strenger Dresscode. Gepflegt reicht, Sportklamotten bitte zu Hause lassen.'],['Wie komme ich hin?','Erzbergerstraße 14, 78224 Singen. Zu Fuß wenige Minuten vom Bahnhof Singen.'],['Was ist Awareness?','Unser Team an Bar und Eingang ist für dich da, wenn du dich unwohl fühlst. Sprich uns einfach an.'],['Kann ich mit Karte zahlen?','Ja, an allen Bars und an der Kasse geht Karte und Handy.']];
const WD=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const MO=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const t0=new Date();t0.setHours(0,0,0,0);
const evs=E.map((e,i)=>({i,d:pd(e[0]),t:e[1],v:e[2],h:e[3],a:e[4],p:e[5]})).filter(e=>e.d>=t0);
const dd=d=>`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.`;
const wk=d=>{const x=new Date(d);x.setDate(x.getDate()-(x.getDay()+6)%7);return x.getTime()};
const filterEvs=f=>{const w0=wk(t0),w1=w0+7*864e5;return evs.filter(e=>f==='all'||(f==='week'&&wk(e.d)===w0)||(f==='next'&&wk(e.d)===w1)||(f==='spec'&&(e.v==='sp'||e.v==='li')))};
const H={scroll:[],render:null};

/* Reveal */
const count=b=>{const n=+b.dataset.n,s=b.dataset.s||'';if(RM){b.textContent=n+s;return}const st=performance.now();const tick=t=>{const p=Math.min(1,(t-st)/1200);b.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const t=en.target;t.classList.add('in');io.unobserve(t);(t.matches('[data-n]')?[t]:[...t.querySelectorAll('[data-n]')]).forEach(count)}}),{rootMargin:'0px 0px -8% 0px'});
const split=el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}const s=document.createElement('span');s.className='w';s.style.setProperty('--i',i++);const t=document.createElement('span');t.textContent=w;s.appendChild(t);f.appendChild(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(el)};
const observeNew=root=>[...(root||document).querySelectorAll('.sp:not([data-s]),.fade:not(.in),.clip:not(.in)')].forEach(el=>{if(el.classList.contains('sp')&&!el.dataset.s){split(el);el.dataset.s=1}io.observe(el)});

/* Tabs */
const doRender=f=>{if(H.render){H.render(H.filter?H.filter(f):filterEvs(f));observeNew()}};
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));doRender(b.dataset.f)}));

/* Marquee */
const mk=(arr,o)=>arr.map((t,i)=>`<span class="${(i+o)%2?'o':''}">${esc(t)}<i class="dot"></i></span>`).join('');
const mq1=$('#mq1'),mq2=$('#mq2');
if(mq1)mq1.innerHTML=mk(evs.slice(0,5).map(e=>e.t),0).repeat(3);
if(mq2)mq2.innerHTML=mk(['Hip-Hop','Throwback','Latin','Schlager','Live'],1).repeat(3);

/* FAQ, Form, Menü */
const qa=$('#qa');
if(qa){qa.innerHTML=Q.map((q,k)=>`<div class="q fade"><button id="q${k}" aria-expanded="false" aria-controls="a${k}">${q[0]}<span class="pl" aria-hidden="true"></span></button><div class="an" id="a${k}" role="region" aria-labelledby="q${k}"><div><p>${q[1]}</p></div></div></div>`).join('');
 $$('.q button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=!q.classList.contains('op');q.classList.toggle('op',o);b.setAttribute('aria-expanded',o)}))}
const fd=$('#f-date');if(fd)fd.innerHTML=evs.map(e=>`<option>${dd(e.d)} ${esc(e.t)}</option>`).join('');
const res=$('#res');if(res)res.addEventListener('submit',async ev=>{ev.preventDefault();if(!res.reportValidity())return;const bt=res.querySelector('button[type=submit]');bt.disabled=true;$('#err').style.display='none';try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(res)).toString()});if(!r.ok)throw 0;res.reset();$('#ok').style.display='block'}catch(e){$('#err').style.display='block'}bt.disabled=false});
const mb=$('#mb'),menu=$('#menu');
const setM=o=>{document.body.classList.toggle('mopen',o);document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');menu.setAttribute('aria-hidden',!o)};
if(mb){mb.addEventListener('click',()=>setM(!document.body.classList.contains('mopen')));$$('#menu a').forEach(a=>a.addEventListener('click',()=>setM(false)));addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)})}
const nx=evs[0];

/* Cursor */
const c1=$('.cur1'),c2=$('.cur2');let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my,hx=0,hy=0;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;hx=mx/innerWidth-.5;hy=my/innerHeight-.5},{passive:true});
const bindHover=()=>{if(!FINE)return;$$('a,button,select,input,textarea').forEach(el=>{if(el.dataset.h)return;el.dataset.h=1;el.addEventListener('mouseenter',()=>c2.classList.add('big'));el.addEventListener('mouseleave',()=>c2.classList.remove('big'))});
 $$('.mag').forEach(b=>{if(b.dataset.m)return;b.dataset.m=1;b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>{b.style.transition='transform .6s cubic-bezier(.16,1,.3,1)';b.style.transform='';setTimeout(()=>b.style.transition='',600)})})};

/* Inhalte kommen aus content/*.json (Editor unter /admin) */
const DATA=(()=>{try{return JSON.parse($('#eleven-data').textContent)}catch(e){return {partys:[],formate:[],einstellungen:{}}}})();
const FARBE={pink:'#ff5fa2',lila:'#9d8cff',gelb:'#ffd23f',tuerkis:'#23d5b4',orange:'#ff8a3d',weiss:'#f2ece9',rot:'#e5162f',gruen:'#3ddc84',blau:'#4da3ff'};
const col=f=>FARBE[f]||(/^#/.test(f||'')?f:'#ff5fa2');
const ES=DATA.einstellungen||{};
const ALL=(DATA.partys||[]).filter(p=>p&&p.datum&&p.titel).map((p,i)=>{V['p'+i]=[p.kategorie||'Party',col(p.farbe)];const h=(p.einlass||'').trim();return {i,d:pd(String(p.datum).slice(0,10)),t:p.titel,v:'p'+i,h,a:p.alter||'',p:p.preis||'',x:p}});
const UP=ALL.filter(e=>e.d>=t0).sort((a,b)=>a.d-b.d),PAST=ALL.filter(e=>e.d<t0).sort((a,b)=>b.d-a.d).slice(0,8);
evs.length=0;UP.forEach(e=>evs.push(e));
const fdS=$('#f-date');if(fdS)fdS.innerHTML=UP.map(e=>`<option>${dd(e.d)} ${esc(e.t)}</option>`).join('')+'<option>Anderer Abend</option>';
/* Öffnungszeiten */
const TG={Mo:'Montag',Di:'Dienstag',Mi:'Mittwoch',Do:'Donnerstag',Fr:'Freitag',Sa:'Samstag',So:'Sonntag'},TI={So:0,Mo:1,Di:2,Mi:3,Do:4,Fr:5,Sa:6};
const OZ=(ES.oeffnungszeiten||[]).filter(o=>o&&o.tag);
const GR=[];OZ.forEach(o=>{const g=GR.find(g=>g.von==o.von&&g.bis==o.bis);if(g)g.t.push(o.tag);else GR.push({von:o.von,bis:o.bis,t:[o.tag]})});
const und=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a.at(-1);
const hShort=GR.map(g=>`${g.t.join(' & ')} ${g.von} bis ${g.bis}`).join(' · ')+(GR.length?' Uhr':'');
const hLines=GR.map(g=>[und(g.t.map(t=>TG[t])),`${g.von} bis ${g.bis} Uhr`]);
const HRS={};OZ.forEach(o=>HRS[TI[o.tag]]=`${o.von} bis ${o.bis}`);
const setH=(s,h)=>{const el=$(s);if(el)el.innerHTML=h};
setH('#h-hours',hLines.map(l=>esc(l[0]+', '+l[1])).join('<br>'));
setH('#f-hours',hLines.map(l=>`<p>${esc(l[0])}<br>${esc(l[1])}</p>`).join(''));
setH('#t-hours','Geöffnet pro Woche: '+esc(GR.map(g=>`${und(g.t)} ${g.von} bis ${g.bis} Uhr`).join(', ')));
setH('#t-days',OZ.length+'×');
const row=(e,k,past)=>`<li class="fade${past?' past':''}" style="transition-delay:${Math.min(k,6)*50}ms"><div class="pr"><span class="d x">${dd(e.d)}<small>${WD[e.d.getDay()]}</small></span><div><div class="tg">${past?'<span class="pill old">Vorbei</span>':(+e.d===+t0?'<span class="pill hot"><i></i>Heute</span>':'<span class="pill hot"><i></i>Nächste Party</span>')}<span class="pill"><i class="dot" style="background:${V[e.v][1]}"></i>${V[e.v][0]}</span></div><h3 class="x">${esc(e.t)}</h3><div class="tg2">${fx(e).join(' · ')}</div></div><div class="facts">${fx(e).map(t=>`<span><b>${t}</b></span>`).join('')}</div><div class="ac">${past?'':'<a class="btn red sm mag" href="#wochenende"><span>Infos & Line-up</span></a><a class="btn line sm mag" href="#tische"><span>Tisch anfragen</span></a>'}</div></div></li>`;
const fx=e=>[e.h?`Einlass ${esc(e.h)} Uhr`:'',e.a?esc(e.a):'',e.p?esc(e.p):''].filter(Boolean);
H.filter=()=>evs;
H.render=()=>{$('#pl').innerHTML=UP.map((e,k)=>row(e,k,false)).join('')+(ES.programm_hinweis?`<li class="empty">${esc(ES.programm_hinweis)}</li>`:(UP.length?'':'<li class="empty">Neue Termine kommen bald auf Instagram.</li>'))+PAST.map((e,k)=>row(e,k+UP.length,true)).join('');bindHover()};
/* Ticker */
const n1=UP[0];
const tk=[n1?`<span><b>${WD[n1.d.getDay()].slice(0,2).toUpperCase()} ${dd(n1.d)}</b>${esc(n1.t)}${n1.h?` · Einlass ab ${esc(n1.h)} Uhr`:''}</span>`:'',...(ES.laufband||[]).slice(0,1).map(l=>`<span><b>${esc(l.titel||'')}</b>${esc(l.text||'')}</span>`),GR.length?`<span><b>GEÖFFNET</b>${esc(GR.map(g=>`${und(g.t)} ${g.von} bis ${g.bis} Uhr`).join(', '))}</span>`:'',...(ES.laufband||[]).slice(1).map(l=>`<span><b>${esc(l.titel||'')}</b>${esc(l.text||'')}</span>`)].join('');
$('#tick').innerHTML=tk+tk;
$('#nxt').textContent=n1?`${WD[n1.d.getDay()]}, ${dd(n1.d)} · ${n1.t}`:'Neue Termine bald auf Instagram';
/* Formate */
const FM=(DATA.formate||[]).filter(f=>f&&f.titel);
/* Marquee */
if(mq1&&FM.length)mq1.innerHTML=mk(FM.map(f=>f.titel),0).repeat(3);
const GEN2=[...new Set(ALL.flatMap(e=>[...(e.x.genres||[]),...(e.x.kategorie||'').split(/\s*[·,&]\s*/)]).map(s=>String(s).trim()).filter(s=>s&&s.length<20))].slice(0,9);
if(mq2&&GEN2.length)mq2.innerHTML=mk(GEN2,1).repeat(3);
/* FAQ */
const Q2=[['Wann habt ihr geöffnet?',(hLines.map(l=>l[0]+' von '+l[1]).join(', ')||'Siehe Instagram')+'. Die genauen Zeiten pro Party stehen auf dem Flyer.'],['Wo genau ist das Eleven?','Erzbergerstraße 14 in 78224 Singen, im ehemaligen Legends Pub (Underground Pub), direkt hinter Munzur Kebap.'],['Ab wie viel Jahren komme ich rein?','Das hängt von der Party ab. Bei den meisten gilt ab 18, bei der Ü30 Party ab 30. Steht immer auf dem Flyer.'],['Gibt es Vorverkauf?','Meistens gibt es nur Abendkasse. Infos zu jeder Party findest du im Programm und auf Instagram.'],['Wie erreiche ich euch?','Am schnellsten per Instagram-Nachricht an @eleven.singen.']];
if(qa){qa.innerHTML=Q2.map((q,k)=>`<div class="q fade"><button id="q${k}" aria-expanded="false" aria-controls="a${k}">${q[0]}<span class="pl" aria-hidden="true"></span></button><div class="an" id="a${k}" role="region" aria-labelledby="q${k}"><div><p>${esc(q[1])}</p></div></div></div>`).join('');
 $$('.q button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=!q.classList.contains('op');q.classList.toggle('op',o);b.setAttribute('aria-expanded',o)}))}
$('#chip').textContent=HRS[t0.getDay()]?`Heute geöffnet, ${HRS[t0.getDay()]} Uhr`:hShort;
/* Nächste Party */
const poster=e=>{const c=V[e.v][1];const img=e.x.flyer?`<img class="pfly" src="${esc(e.x.flyer)}" alt="Flyer ${esc(e.t)}" loading="lazy" decoding="async">`:'';return `${img||`<svg viewBox="0 0 500 400" preserveAspectRatio="xMinYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="500" height="400" fill="#1a1112"/><circle cx="410" cy="60" r="190" fill="${c}"/><circle cx="410" cy="60" r="120" fill="#1a1112" opacity=".18"/><rect x="-20" y="230" width="560" height="22" fill="#e5162f" transform="rotate(-8 250 240)"/><text x="28" y="52" font-family="Archivo" font-stretch="125%" font-weight="900" font-size="24" fill="#fff">ELEVEN</text></svg>`}<span class="pd x">${e.d.getDate()}.${e.d.getMonth()+1}.</span>`};
const sc=UP[0];const wo=$('#wochenende');
if(sc){const x=sc.x;
 wo.querySelector('.sec-h .num').textContent=`02 / Nächste Party · ${WD[sc.d.getDay()].slice(0,2)} ${dd(sc.d)}`;
 wo.querySelector('.sec-h h2').textContent=sc.t.split(' · ')[0]+'.';
 const info=[`${WD[sc.d.getDay()]}, ${dd(sc.d)}`,sc.h?`Einlass ab ${esc(sc.h)} Uhr`:'',x.start?`Start ${esc(x.start)} Uhr`:'',sc.p?esc(sc.p):'',sc.a?esc(sc.a):''].filter(Boolean).join(' · ');
 $('#two').innerHTML=`<article class="ec fade"><div class="po">${poster(sc)}</div><div class="bd"><span class="wd">${info}</span><h3 class="x">${esc(sc.t)}</h3>${x.zitat?`<span class="m">${esc(x.zitat)}</span>`:''}${x.extra?`<span class="m gw">${esc(x.extra)}</span>`:''}${(x.genres||[]).length?`<div class="gen">${x.genres.map(g=>`<span class="pill">${esc(g)}</span>`).join('')}</div>`:''}${(x.djs||[]).length?`<ul class="djs">${x.djs.map(d=>`<li><b>${esc(d.name||'')}</b> <small>${esc(d.info||'')}</small></li>`).join('')}</ul>`:''}<div class="ac"><a class="btn mag" href="https://www.instagram.com/eleven.singen/" target="_blank" rel="noopener"><span>Infos auf Instagram</span><span class="ar">→</span></a><a class="btn line mag" href="#tische"><span>Tisch anfragen</span></a></div></div></article>`;
 const cw=$('.cdw');if(cw){cw.querySelector('h3').textContent='Noch bis zur Party';cw.querySelector('p').textContent=[`${WD[sc.d.getDay()].slice(0,2)} ${dd(sc.d)}`,sc.h?`Einlass ab ${sc.h.replace(/:00$/,'')} Uhr`:'',x.countdown_text||''].filter(Boolean).join(' · ');const cd=cw.querySelector('.cd');if(cd)cd.setAttribute('aria-label','Countdown bis '+sc.t)}
 const mtx=$('#mtix span');if(mtx)mtx.textContent=`${sc.t.split(' · ')[0]} · ${dd(sc.d)}`;
}else{if(wo)wo.style.display='none';const m=$('#mtix');if(m)m.hidden=true;$$('a[href="#wochenende"]').forEach(a=>a.setAttribute('href','#programm'))}
/* Countdown */
const hh=(sc&&/^(\d{1,2})(?::(\d{2}))?/.exec(sc.h))||[0,21,0];
const NX=sc?new Date(sc.d.getFullYear(),sc.d.getMonth(),sc.d.getDate(),+hh[1],+(hh[2]||0)):new Date();const p2=n=>String(n).padStart(2,'0');
const cdt=()=>{let s=Math.max(0,Math.floor((NX-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;$('#cd-d').textContent=p2(d);$('#cd-h').textContent=p2(Math.floor(s/3600));$('#cd-m').textContent=p2(Math.floor(s%3600/60));$('#cd-s').textContent=p2(s%60)};if(sc){cdt();setInterval(cdt,1000)}
/* Formate mit Flyer */
const vin=c=>`<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#0b0708"/>${[88,78,68,58,48].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#2a2223" stroke-width="1.2"/>`).join('')}<path d="M100 2 A98 98 0 0 1 190 62" stroke="rgba(255,255,255,.16)" stroke-width="8" fill="none"/><circle cx="100" cy="100" r="34" fill="${c}"/><text x="100" y="98" text-anchor="middle" font-family="Archivo" font-stretch="125%" font-weight="900" font-size="11" fill="#0b0708">ELEVEN</text><text x="100" y="114" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="8" fill="#0b0708">SINGEN</text><circle cx="100" cy="104" r="2.5" fill="#0b0708"/></svg>`;
const POS={oben:'50% 0%',mitte:'50% 45%',unten:'50% 100%'};
if(FM.length)$('#stack').innerHTML=FM.map((f,k)=>{const c=col(f.farbe);return `<article class="sc2${f.flyer?' fl':''}" style="--k:${k};--c:${c};${f.flyer?'':'background:'+c}">${f.flyer?`<img class="fly" src="${esc(f.flyer)}" alt="Flyer ${esc(f.titel)}" style="object-position:${POS[f.ausschnitt]||POS.mitte}" loading="lazy" decoding="async">`:''}<div class="tx"><span class="no">${String(k+1).padStart(2,'0')} / ${String(FM.length).padStart(2,'0')}</span><h3 class="x">${esc(f.titel)}</h3><p>${esc(f.text||'')}</p>${f.hinweis?`<span class="when">${esc(f.hinweis)}</span>`:''}</div><div class="vin">${vin(c)}</div></article>`}).join('');
/* Scroll */
const hc=$('#hcard'),big=$('#big'),fig=$('#fig'),cards=$$('.sc2'),vins=$$('.sc2 .vin svg'),mt=$('#mtix');
H.scroll.push((y,vh)=>{
 const calm=document.documentElement.classList.contains('calm');
 mt.classList.toggle('on',y>vh*.8&&y<document.documentElement.scrollHeight-vh*1.6);
 if(RM||calm)return;
 if(y<vh*1.3){const p=Math.min(1,y/vh);hc.style.transform=`scale(${1-p*.08})`;hc.style.borderRadius=(22+p*30)+'px';big.style.transform=`translate3d(${hx*-18}px,${y*.22+hy*-10}px,0)`;fig.style.transform=`translateX(-50%) translate3d(${hx*14}px,${y*.06}px,0)`}
 cards.forEach((c,k)=>{vins[k].style.transform=`rotate(${y*.3}deg)`;const n2=cards[k+1];if(!n2){c.style.transform='';return}const a=c.getBoundingClientRect(),b=n2.getBoundingClientRect();const ov=Math.min(1,Math.max(0,(a.bottom-b.top)/a.height));c.style.transform=`scale(${1-ov*.06})`;c.style.filter=`brightness(${1-ov*.25})`});
});
/* Weniger Bewegung */
const cb=$('#calm');cb.addEventListener('click',()=>{const on=!document.documentElement.classList.contains('calm');document.documentElement.classList.toggle('calm',on);cb.setAttribute('aria-pressed',on);cb.textContent=on?'Mehr Bewegung':'Weniger Bewegung';if(on){[hc,big,fig,...cards,...vins].forEach(el=>{el.style.transform='';el.style.filter=''});$$('.mq .row').forEach(r=>r.style.transform='')}});

doRender('all');
observeNew();
bindHover();
/* Loop */
const nav=$('#nav');
let lastY=scrollY,vel=0,m1=0,m2=0;
const loop=()=>{const y=scrollY,vh=innerHeight;vel+=((y-lastY)-vel)*.15;
 nav.classList.toggle('solid',y>60);
 if(y>vh&&y>lastY+2&&!document.body.classList.contains('lock'))nav.classList.add('hide');if(y<lastY-2)nav.classList.remove('hide');
 lastY=y;
 if(!RM&&!document.documentElement.classList.contains('calm')){
  if(mq1&&mq2){const sp=1.1+Math.min(Math.abs(vel)*.25,14);m1-=sp;m2+=sp;const w1=mq1.scrollWidth/3,w2=mq2.scrollWidth/3;if(-m1>w1)m1+=w1;if(m2>0)m2-=w2;const sk=Math.max(-8,Math.min(8,vel*.2));
   mq1.style.transform=`translate3d(${m1}px,0,0) skewX(${-sk}deg)`;mq2.style.transform=`translate3d(${m2-w2}px,0,0) skewX(${-sk}deg)`}
 }
 H.scroll.forEach(f=>f(y,vh,vel));
 if(c1){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;c1.style.transform=`translate(${mx-4}px,${my-4}px)`;c2.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`}
 requestAnimationFrame(loop)};
requestAnimationFrame(loop);
/* Preloader */
const pre=$('#pre'),pc=$('#pc'),pb=$('#pb');
const done=()=>{pre.classList.add('out');document.body.classList.remove('lock');setTimeout(()=>document.documentElement.classList.add('ready'),350);setTimeout(()=>pre.classList.add('gone'),1400)};
if(RM){if(!RM)document.documentElement.classList.add('notr');pre.classList.add('gone');document.body.classList.remove('lock');document.documentElement.classList.add('ready');const m=/y=(\d+)/.exec(location.search);if(m)setTimeout(()=>scrollTo(0,+m[1]),50)}
else if($('#pw')){let fin=false;const ws=$$('#pw span');const skip=()=>{if(!fin){fin=true;done()}};
 ws.forEach((w,k)=>setTimeout(()=>w.classList.add('on'),250+k*420));setTimeout(skip,250+ws.length*420+650);
 addEventListener('keydown',skip,{once:true});pre.addEventListener('click',skip);}
else{const st=performance.now(),D=1600;let fin=false;
 const step=t=>{const p=Math.min(1,(t-st)/D),e=1-Math.pow(1-p,2.2);pc.textContent=String(Math.round(e*100)).padStart(3,'0');pb.style.width=(e*100)+'%';
  if(p<1)requestAnimationFrame(step);else if(!fin){fin=true;pre.classList.add('logo');setTimeout(done,900)}};
 requestAnimationFrame(step);
 const skip=()=>{if(!fin){fin=true;done()}};
 addEventListener('keydown',skip,{once:true});pre.addEventListener('click',skip);setTimeout(skip,4500)}


/* Plakate (Editor: „Plakate“) */
(()=>{const row=$('#pkrow'),sec=$('#plakate'),box=$('#pkbox');if(!row)return;
 const PK=(DATA.plakate||[]).filter(p=>p&&p.bild&&(!p.bis||pd(String(p.bis).slice(0,10))>=t0));
 if(!PK.length){sec.style.display='none';return}
 row.innerHTML=PK.map((p,k)=>`<button class="igp fade" type="button" data-src="${esc(p.bild)}" data-alt="${esc(p.titel||'Plakat')}" style="transition-delay:${k*60}ms"><img src="${esc(p.bild)}" alt="${esc(p.titel||'Plakat ELEVEN')}" loading="lazy" decoding="async">${p.titel?`<span class="igc">${esc(p.titel)}</span>`:''}</button>`).join('');
 observeNew(row);bindHover();
 const bi=box.querySelector('img');
 row.addEventListener('click',e=>{const b=e.target.closest('button[data-src]');if(!b)return;bi.src=b.dataset.src;bi.alt=b.dataset.alt;box.showModal()});
 box.addEventListener('click',()=>box.close());
})();
/* Instagram-Feed (Behold). Feed-ID kommt aus den Einstellungen im Editor */
const BEHOLD_FEED_ID=(ES.instagram_feed_id||'').trim().replace(/^https?:\/\/feeds\.behold\.so\//,'').replace(/\/.*$/,'');
(()=>{const row=$('#igrow'),box=$('#igload'),btn=$('#igbtn');if(!row||!BEHOLD_FEED_ID)return;
 const ago=d=>{const s=(Date.now()-new Date(d))/864e5;return s<1?'Heute':s<2?'Gestern':s<7?`Vor ${Math.floor(s)} Tagen`:new Date(d).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})};
 const load=async()=>{try{const r=await fetch('https://feeds.behold.so/'+BEHOLD_FEED_ID);if(!r.ok)throw 0;const j=await r.json();const ps=(j.posts||[]).slice(0,9);if(!ps.length)return;
  row.innerHTML=ps.map((p,k)=>{const sz=p.sizes&&(p.sizes.medium||p.sizes.large||p.sizes.small);const src=sz?sz.mediaUrl:(p.thumbnailUrl||p.mediaUrl);if(!src)return'';const cap=esc((p.prunedCaption||p.caption||'').split('\n')[0].slice(0,140));const alt=esc(p.altText||cap||'Instagram-Post von @eleven.singen');
   return `<a class="igp fade" href="${esc(p.permalink)}" target="_blank" rel="noopener" style="transition-delay:${k*60}ms"><img src="${esc(src)}" alt="${alt}" loading="lazy" decoding="async"><span class="igd">${ago(p.timestamp)}</span>${p.mediaType==='VIDEO'?'<span class="igv">▶ Reel</span>':''}${cap?`<span class="igc">${cap}</span>`:''}</a>`}).join('');
  box.hidden=true;observeNew(row);bindHover()}catch(e){box.hidden=false}};
 const C=window.ElevenConsent;let done=false;const go=()=>{if(done)return;done=true;load()};
 if(C&&C.media())go();else{box.hidden=false;btn.addEventListener('click',()=>{if(C)C.allowMedia();else go()})}
 if(C)C.on(st=>{if(st.media)go()});
})();
}
