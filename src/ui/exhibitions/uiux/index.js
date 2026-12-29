import "./uiux.css";

let mounted = false;
export function mountUiuxExhibitions() {
  if (mounted) return;
  mounted = true;
(()=>{const D=[{"id": "keymode", "name": "Keymode", "kind": "Mobile bookstore app", "shape": "phone", "bg": "#1d3b34", "fg": "#f4efe2", "ac": "#d9a441", "pal": ["#050102", "#380a0e", "#160305", "#541016", "#75171f"], "type": "Persian-first, right-to-left interface", "role": "Early prototype designed and coded by me. The current site, keymode.com/books, was built with a team.", "over": "An early interactive prototype of the Keymode bookstore. Try it inside the phone.", "prob": "Browsing books on a phone should feel like walking along shelves, not reading a product table.", "sol": "Virtual shelves, curated lists, a personal shelf and a short checkout.", "who": "A reader who buys a few books a month and likes curated suggestions.", "flow": ["Explore", "Open a book", "Add to basket", "Review order", "Order sealed"], "wire": ["Shelf", "Curated lists", "My shelf", "Profile and cart"], "dec": ["Shelves and covers lead, text follows.", "Four clear destinations keep navigation in thumb reach."], "shots": [], "live": true}, {"id": "recepd", "name": "receD", "kind": "Recipe web app", "shape": "web", "bg": "#140c08", "fg": "#f6ead9", "ac": "#f8c38a", "pal": ["#0d0907", "#f8c38a", "#f6ead9", "#6b3d1f"], "type": "High-contrast serif", "role": "Logo, UI/UX design and development: all by me", "over": "A recipe site where people search, save and publish recipes.", "prob": "Recipes are scattered, and servings rarely match the table you cook for.", "sol": "Search, bookmarks, recipe upload and a servings control that rescales ingredients.", "who": "A home cook who saves favourites and adjusts portions for guests.", "flow": ["Search", "Open recipe", "Set servings", "Bookmark", "Add your own"], "wire": ["Hero", "Services", "Recipe carousel", "Bookmarks", "Add recipe", "Contact"], "dec": ["Dark ground lets food photography carry the colour.", "Warm apricot marks headings and actions."], "shots": [{"src": "assets/8ba08d14cd.webp", "cap": "Website"}, {"src": "assets/0cdc1849bd.webp", "cap": "Recipe view"}], "live": null}, {"id": "iwallet", "name": "iWallet", "kind": "Banking website and app", "shape": "web", "bg": "#08227a", "fg": "#ffffff", "ac": "#35bdf5", "pal": ["#0a1f8f", "#35bdf5", "#ffffff", "#4bb543", "#c8463d"], "type": "Humanist serif", "role": "Logo, UI/UX design and development: all by me", "over": "A minimalist digital bank: landing page, login and account dashboard.", "prob": "Everyday banking screens bury the balance under menus.", "sol": "One dashboard with balance, movements, transfer, loan and account closing.", "who": "Someone who wants to check money and send it in under a minute.", "flow": ["Landing", "Log in", "See balance", "Transfer or loan", "Log out"], "wire": ["Balance", "Movements list", "Action cards", "In, out, interest"], "dec": ["Green and red separate deposits from withdrawals, alongside text labels.", "Each action has its own colour card."], "shots": [{"src": "assets/49b7dd5160.webp", "cap": "Website"}, {"src": "assets/b0c078157a.webp", "cap": "Log in"}, {"src": "assets/a19338dbcc.webp", "cap": "Account"}], "live": null}, {"id": "axis", "name": "Axis", "kind": "Productivity dashboard", "shape": "wide", "bg": "#fff0b8", "fg": "#1d1d1d", "ac": "#5d5a57", "pal": ["#ffe99a", "#ffffff", "#d9d9d9", "#5d5a57", "#1f1f1f"], "type": "Rounded geometric sans", "role": "Logo, UI/UX design and development: all by me", "over": "A work dashboard for projects, focus time, calendar and tasks.", "prob": "Project status, timer and to-dos usually live in separate tools.", "sol": "A single bento view that shows the whole working day.", "who": "A team member juggling several projects with deadlines.", "flow": ["Check status", "Pick a task", "Start timer", "Tick off", "Review week"], "wire": ["Status filters", "Profile and progress", "Project feed", "Timer and calendar", "Task list"], "dec": ["Soft yellow keeps a dense screen calm.", "The dark task card is the single strongest focal point."], "shots": [{"src": "assets/38ce01a84a.webp", "cap": "Dashboard"}], "live": null}, {"id": "modiy", "name": "Moodly", "kind": "Music website", "shape": "web", "bg": "#0c0c10", "fg": "#e4e2dc", "ac": "#4a3bff", "pal": ["#2614c9", "#0b0b0d", "#e0dfda", "#777777"], "type": "Thin decorative display", "role": "Logo, UI/UX design and development: all by me", "over": "A music discovery site organised by instrument and genre.", "prob": "Genre lists are dull and give no sense of mood.", "sol": "A vinyl hero, instrument gallery and expanding genre panels.", "who": "A listener who chooses music by mood more than by artist.", "flow": ["Choose a mood", "Browse instruments", "Open a genre", "Get in touch"], "wire": ["Vinyl hero", "Instrument gallery", "Genre accordion", "Stats", "Contact"], "dec": ["Black and white photography with one electric blue.", "Vertical genre spines echo records on a shelf."], "shots": [{"src": "assets/74d831edaa.webp", "cap": "Website"}], "live": null}, {"id": "maply", "name": "Maply", "kind": "Workout map app", "shape": "wide", "bg": "#3b2158", "fg": "#ffffff", "ac": "#ff0aa8", "pal": ["#46285f", "#2a1138", "#ff0aa8", "#a866b8"], "type": "Heavy rounded sans", "role": "Logo, UI/UX design and development: all by me", "over": "Log runs and rides directly on a map.", "prob": "A workout number means little without its route.", "sol": "A side log beside a dark map, with start and finish pins.", "who": "A casual runner or cyclist tracking progress.", "flow": ["Click the map", "Choose type", "Enter data", "Save", "Edit or delete"], "wire": ["Log form", "Workout list", "Map", "Zoom"], "dec": ["Magenta is reserved for route, pins and inputs."], "shots": [{"src": "assets/135036aa6f.webp", "cap": "App"}], "live": null}, {"id": "games", "name": "Arcade", "kind": "Four small games", "shape": "arcade", "bg": "#a8322f", "fg": "#fff4e0", "ac": "#ffd23f", "pal": ["#63340f", "#cfa15e", "#d3c94d", "#3ca77c", "#983a37", "#3a3a3a"], "type": "Chunky display type, one mood per game", "role": "Logo, UI/UX design and development: all by me", "over": "Sudoku, a two-player dice game and a number guessing game.", "prob": "Small games need rules you understand at a glance.", "sol": "One screen each, large controls and a visible score.", "who": "Anyone with two spare minutes.", "flow": ["Open", "Make a move", "Get feedback", "Play again"], "wire": ["Title", "Board", "Controls", "Score"], "dec": ["Each game has its own palette, like separate cartridges."], "shots": [{"src": "assets/12a6e9d0c9.webp", "cap": "Sudoku"}, {"src": "assets/d53ff88a2a.webp", "cap": "Dice"}, {"src": "assets/572340fd96.webp", "cap": "Guess my number"}], "live": null}],APP="";window.UXD=D;const uxBg=document.createElement('div');uxBg.id='ux-backdrop';document.body.appendChild(uxBg);const r=document.createElement('div');r.id='ux';r.setAttribute('role','dialog');r.setAttribute('aria-label','Case study');document.body.appendChild(r);new MutationObserver(()=>{uxBg.classList.toggle('on',r.classList.contains('on'));}).observe(r,{attributes:true,attributeFilter:['class']});
const F={recepd:'"Cormorant Garamond",Garamond,serif',iwallet:'"Palatino Linotype",serif',axis:'"Century Gothic",Verdana,sans-serif',modiy:'"Copperplate Gothic Light","Trebuchet MS",sans-serif',maply:'"Trebuchet MS",sans-serif',games:'"Cooper Black",Impact,serif',keymode:'Tahoma,sans-serif'};
let last=null;const head=(n,t)=>`<p class="num">${n}</p><h2>${t}</h2>`;const bg=s=>`style="background-image:url(${s})"`;
window.openUxExhibit=i=>{const p=D[i],s=p.shots.map(x=>x.src);last=document.activeElement;
const phone='<div class="live"><iframe title="Keymode prototype" sandbox="allow-scripts allow-same-origin"></iframe></div>';
const hero=p.live?phone:`<div class="stage">${[0,1,2].map(k=>`<div class="m" ${bg(s[k%s.length])}></div>`).join('')}</div>`;
r.style.cssText=`--bg:${p.bg};--fg:${p.fg};--ac:${p.ac};font-family:${F[p.id]}`;
r.innerHTML=`<nav class="top"><button data-close>Back to drawer</button>${D.map((q,k)=>`<button data-go="${k}" ${k==i?'aria-current="true"':''}>${q.name}</button>`).join('')}</nav>
<header class="hero ${p.shape=='phone'?'':'web'}"><div class="w"><h1>${p.name}</h1><p>${p.kind}. ${p.over}</p><p>${p.role}</p></div>${hero}</header>
<main class="w">${head('01','About the project')}<div class="two">${s.length?`<div class="float">${[0,1,2].map(k=>`<i ${bg(s[k%s.length])}></i>`).join('')}</div>`:`<div class="phonew">${p.wire.map(x=>`<span>${x}</span>`).join('')}</div>`}<p style="font-size:24px">${p.over}</p></div>
<div class="path"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M50 8C105 6 105 50 50 50S-5 94 45 96"/></svg><div><h3>The problem</h3><p>${p.prob}</p></div><div><h3>The solution</h3><p>${p.sol}</p></div></div>
${head('02','Design process')}<div class="steps">${[['♡','Understand','Proto-persona<br>Problem'],['⌘','Structure','User flow<br>Wireframe'],['✎','Design','Colour and type<br>Screens'],['‹›','Build','Front-end code']].map(a=>`<div><b aria-hidden="true">${a[0]}</b><h3>${a[1]}</h3><small>${a[2]}</small></div>`).join('')}</div>
${head('03','Design system')}<div class="sys">${(p.pal||[]).map((c,k)=>`<div class="sw" style="background:${c};--r:${k%2?5:-5}deg"><em>${c}</em></div>`).join('')}</div>
<div class="two" style="margin-top:60px"><div class="aa"><b>Aa</b><h3>${p.type}</h3><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</p></div><div class="phonew" aria-label="Structure wireframe">${p.wire.map(x=>`<span>${x}</span>`).join('')}</div></div>
${head('04','User flow')}<div class="flow">${p.flow.map(x=>`<span>${x}</span>`).join('<i></i>')}</div>
<div class="two"><div class="card"><h3>Proto-persona</h3><p>${p.who} A design assumption, not interview data.</p></div><div class="card"><h3>Design decisions</h3>${p.dec.map(x=>`<p>${x}</p>`).join('')}</div></div>
${s.length?head('05','Final screens')+`<div class="wall">${p.shots.map(x=>`<button data-zoom aria-label="Enlarge ${x.cap}"><img src="${x.src}" alt="${p.name} ${x.cap}"></button>`).join('')}</div>`:'<div style="height:90px"></div>'}</main>`;
const f=r.querySelector('iframe');if(f&&APP)f.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(APP),c=>c.charCodeAt(0)));r.classList.add('on');r.scrollTop=0;window.dispatchEvent(new Event('studio:overlay-change'));r.querySelector('button').focus()};
const close=()=>{r.onscroll=null;if(window.__uxCleanup){try{window.__uxCleanup();}catch(e){}}r.classList.remove('on');r.innerHTML='';window.resetUxBoxes();window.dispatchEvent(new Event('studio:overlay-change'));last&&last.focus&&last.focus()};
uxBg.addEventListener('click',()=>{if(r.classList.contains('on'))close();});
r.addEventListener('click',e=>{const z=e.target.closest('.zoom');if(z){if(e.target===z||e.target.closest('[data-zoom-close]')||e.target.classList.contains('zoom-body'))z.remove();return}const b=e.target.closest('button');if(!b)return;if('close'in b.dataset)close();else if(b.dataset.go)openUxExhibit(+b.dataset.go);else if('zoom'in b.dataset){const d=document.createElement('div');d.className='zoom';d.innerHTML='<div class="zoom-head"><button type="button" class="zoom-back" data-zoom-close>← Back to Case Study</button><button type="button" class="zoom-back" data-zoom-close>×</button></div><div class="zoom-body">'+b.innerHTML+'</div>';r.appendChild(d)}});
window.addEventListener('keydown',e=>{if(!r.classList.contains('on'))return;e.stopImmediatePropagation();if(e.key==='Escape'){const z=r.querySelector('.zoom');z?z.remove():close()}},true)})();

(()=>{const D=window.UXD,r=document.getElementById('ux'),base=window.openUxExhibit;
const shots=p=>`<div class="sh">${p.shots.map(x=>`<button data-zoom aria-label="Enlarge ${x.cap}"><img src="${x.src}" alt="${x.cap}"></button>`).join('')}</div>`;
const sw=p=>`<div class="dots">${(p.pal||[]).map(c=>`<i style="--c:${c}" title="${c}"></i>`).join('')}</div><p>${p.type}</p>`;
const C=p=>[['About',`<p>${p.over}</p><p>${p.role}</p>`],['Problem',`<p>${p.prob}</p><p>Proto-persona (an assumption): ${p.who}</p>`],['Solution',`<p>${p.sol}</p>`],['Flow',`<p>${p.flow.join(' → ')}</p>`],['Identity',sw(p)],['Screens',p.shots.length?shots(p):`<p>${p.wire.join(' · ')}</p>`]];
const sec=c=>`<h2>${c[0]}</h2>${c[1]}`;
const $=q=>r.querySelector(q),all=q=>[...r.querySelectorAll(q)];
const tabs=(c,pick,first=0)=>{const go=k=>{$('.out').innerHTML=sec(c[k]);all('[data-k]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===k));pick&&pick(k)};all('[data-k]').forEach(b=>b.onclick=()=>go(+b.dataset.k));go(first)};
let ac;const note=k=>{try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=[196,220,262,294,330,392][k];g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(ac.destination);o.start();o.stop(t+1.2)}catch(e){}};
const V={
modiy(x,p,c){x.innerHTML=`<h1>Moodly</h1><p>Play the page. Each string is a chapter.</p><div class="two2"><div class="strings">${c.map((q,k)=>`<button data-k="${k}">${q[0]}</button>`).join('')}</div><div class="out" aria-live="polite"></div></div>`;let on=0;tabs(c,k=>{const b=all('[data-k]')[k];if(on++){note(k);b.classList.remove('pl');void b.offsetWidth;b.classList.add('pl')}})},
recepd(x,p,c){x.innerHTML=`<div class="two2"><div class="table"><div class="plate" style="background-image:url(${p.shots[1].src})"></div>${c.map((q,k)=>{const a=k*Math.PI/3-Math.PI/2;return`<button data-k="${k}" style="left:${50+44*Math.cos(a)}%;top:${50+44*Math.sin(a)}%">${q[0]}</button>`}).join('')}</div><div><h1>receD</h1><div class="out" aria-live="polite"></div></div></div>`;tabs(c,k=>$('.plate').style.rotate=k*60+'deg')},
maply(x,p,c){x.innerHTML=`<div class="km">0.0 km</div><h1>Maply</h1><p>Scroll to run the case study.</p><div class="route"><svg viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M20 0C20 70 85 40 80 110S10 150 20 210S90 250 80 310S10 350 20 410S90 450 80 510S40 560 50 600"/></svg>${c.map((q,k)=>`<div class="stop" style="top:${k*16.5+2}%;${k%2?'right':'left'}:0">${sec(q)}</div>`).join('')}</div>`;const l=$('.route path');l.style.strokeDasharray=1;const f=()=>{const n=Math.min(1,(r.scrollTop+innerHeight*.6)/r.scrollHeight);l.style.strokeDashoffset=1-n;$('.km').textContent=(n*5).toFixed(1)+' km'};r.onscroll=f;f()},
keymode(x,p,c,frame){const pages=[['Keymode',c[0][1]],...c.slice(1,5),['Try the app','']];x.innerHTML=`<div class="book">${pages.map((q,k)=>`<div class="leaf" style="z-index:${20-k}">${k<pages.length-1?sec(q):''}</div>`).join('')}</div><p style="text-align:center;margin:auto"><button data-t="-1">← Previous page</button> &nbsp; <button data-t="1">Next page →</button></p>`;const L=all('.leaf');if(frame)L[L.length-1].appendChild(frame);let n=0;all('[data-t]').forEach(b=>b.onclick=()=>{n=Math.max(0,Math.min(L.length-1,n+ +b.dataset.t));L.forEach((l,k)=>{l.classList.toggle('done',k<n);l.inert=k!==n})});L.forEach((l,k)=>l.inert=k>0)},
iwallet(x,p,c){x.innerHTML=`<h1 style="text-align:center">iWallet</h1><div class="slot"></div><div class="tape" aria-live="polite"></div><button class="print"></button>`;let n=0;const b=$('.print'),go=()=>{const d=document.createElement('section');d.innerHTML=sec(c[n++]);$('.tape').appendChild(d);b.textContent=n<c.length?`Print next: ${c[n][0]}`:'End of statement';b.disabled=n>=c.length;if(n>1)d.scrollIntoView({behavior:'smooth',block:'nearest'})};b.onclick=go;go()},
axis(x,p,c){const at=[[0,0],[34,40],[68,0],[0,360],[34,410],[66,340]];x.innerHTML=`<h1>Axis</h1><p>Your desk. Drag the widgets around.</p><div class="desk">${c.map((q,k)=>`<div class="wg" style="left:${at[k][0]}%;top:${at[k][1]}px">${sec(q)}</div>`).join('')}</div>`;let z=1;all('.wg').forEach(w=>{w.onpointerdown=e=>{if(e.target.closest('button')||innerWidth<801)return;const dx=e.clientX-w.offsetLeft,dy=e.clientY-w.offsetTop;w.style.zIndex=++z;w.setPointerCapture(e.pointerId);w.onpointermove=m=>{w.style.left=m.clientX-dx+'px';w.style.top=m.clientY-dy+'px'};w.onpointerup=w.onpointercancel=()=>w.onpointermove=null}})},
games(x,p,c){x.innerHTML=`<h1 style="text-align:center">Arcade</h1><div class="cons"><button class="screen" data-zoom aria-label="Enlarge game"></button><div class="carts">${p.shots.map((q,k)=>`<button data-g="${k}">${q.cap}</button>`).join('')}</div></div><div style="max-width:720px;margin:40px auto">${c.slice(0,5).map(sec).join('')}</div>`;const go=k=>{$('.screen').innerHTML=`<img src="${p.shots[k]?p.shots[k].src:'games/tictactoe/img/vector.png'}" alt="${p.shots[k].cap}">`;all('[data-g]').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))};all('[data-g]').forEach(b=>b.onclick=()=>go(+b.dataset.g));go(0)}};
window.openUxExhibit=i=>{r.onscroll=null;base(i);const p=D[i],frame=r.querySelector('iframe'),nav=$('.top'),x=document.createElement('div');x.className='x';r.querySelectorAll('header,main').forEach(e=>e.remove());nav.after(x);if(frame)frame.title='Keymode prototype';V[p.id](x,p,C(p),frame);r.scrollTop=0}})();

(()=>{const r=document.getElementById('ux'),prev=window.openUxExhibit,A='assets/r-';
const img=(n,c='',s='')=>`<img class="${c}" style="${s}" src="${A+n}.webp" alt="">`;
const head=(k,t,p)=>`<div class="rv"><p class="k">${k}</p><h2>${t}</h2><p style="max-width:680px">${p}</p></div>`;
const html=()=>`<div class="rc">
<section class="hero cov"><div class="cl"><p class="k">UI/UX case study · 2026</p><h1>receD</h1><h2>Rethinking how a home cook finds, keeps and scales a recipe.</h2><dl>${[['Role','Logo, UI/UX design, development'],['Product','Recipe web app'],['Focus','Search, bookmarks, servings, upload'],['Inside','Research assumptions, flow, wireframe, design system']].map(m=>`<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join('')}</dl></div>
<div class="art" aria-hidden="true">${img('view','m1')}${img('site','m2')}${img('food','m3')}<svg class="bowl" viewBox="0 0 200 200"><circle cx="100" cy="100" r="99" fill="#24150b"/><path id="rg" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0" fill="none"/><text fill="#f8c38a" font-size="19"><textPath href="#rg" textLength="448">CASE STUDY ✦ RECED ✦ FROM IDEA TO CODE ✦</textPath></text></svg></div></section>
<div class="mq" aria-hidden="true"><div>${'Search ✦ Cook ✦ Bookmark ✦ Share ✦ '.repeat(8)}</div></div>
<section>${head('Overview','One warm kitchen table','Cooking inspiration is usually noisy: pop-ups, endless stories and tiny text. receD goes the other way. A near-black ground lets the food carry the colour, apricot marks what you can act on, and a serif voice makes it feel like a cookbook rather than a database.')}</section>
<div class="pin"><div class="stick"><p class="k">The website, top to bottom</p><div class="lap"><div class="lid2">${img('site','scr')}</div><div class="deck2"></div></div><div class="bar"><i></i></div></div></div>
<section class="cream">${head('The challenge','Why another recipe site?','Three frictions shaped the brief. They are design assumptions drawn from how people cook, not results of a user study.')}
<div class="g3" style="margin-top:40px">${[['Finding','Recipes are scattered across sites and screenshots, so searching starts from zero every time.','One search and a browsable carousel.'],['Keeping','A recipe you liked last week is hard to find again when you need it.','Bookmarks with their own section.'],['Scaling','Recipes rarely match the number of people at the table.','A servings control that recalculates ingredients.']].map((a,i)=>`<div class="card rv"><b>${i+1}</b><h3>${a[0]}</h3><p>${a[1]}</p><p class="k">→ ${a[2]}</p></div>`).join('')}</div></section>
<section><div class="g2"><div class="rv">${img('food','','width:100%;border-radius:50% 50% 24px 24px')}</div><div class="rv"><p class="k">Proto-persona</p><h2>The weekend host</h2><p>Cooks a few nights a week and likes having friends over. Wants to decide quickly, adjust portions without mental maths and return to favourites.</p><h3>Goals</h3><p>Find a dish fast. Cook the right amount. Keep what worked.</p><h3>Frustrations</h3><p>Long intros, lost links, doing fractions with wet hands.</p></div></div></section>
<section>${head('Process','From idea to working code','Because I handled design and development, every decision was made with the build in mind.')}<div class="line">${[['Define','Named the three core jobs: search, keep and scale. Adding a recipe became the fourth.'],['Structure','Ordered one page as a journey: hero, services, recipes, bookmarks, add, contact.'],['Wireframe','Blocked out the recipe view so ingredients sit beside the photo, never below it.'],['Visual design','Drew the logo, set the dark palette and serif type, and framed photography in soft corners.'],['Develop','Turned the design into a working front end.']].map((a,i)=>`<div class="rv"><i>${i+1}</i><div><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`).join('')}</div></section>
<section>${head('Wireframe to final','Drag to cook the sketch','The recipe view keeps what you need while cooking on one screen: ingredients, servings, time, save and delete.')}<div class="cmp rv">${img('view')}<div class="wf">${[[7,13,31,7],[7,25,30,48],[7,79,31,7],[44,15,48,49],[44,70,36,13],[85,69,7,7]].map(a=>`<i style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%;height:${a[3]}%"></i>`).join('')}</div><b></b><input type="range" aria-label="Compare wireframe and final design" value="50"></div></section>
<section>${head('Design system','Ingredients of the interface','A short palette and a small set of parts, repeated everywhere.')}<div class="rv" style="display:flex;flex-wrap:wrap;padding-left:30px;margin:40px 0">${[['#0d0907','#fff'],['#3a2011','#fff'],['#6b3d1f','#fff'],['#f8c38a','#000'],['#f6ead9','#000']].map(c=>`<div class="dot" style="background:${c[0]};color:${c[1]}">${c[0]}</div>`).join('')}</div>
<div class="g2 rv"><div><div style="font-size:220px;line-height:1;color:var(--a)">Aa</div><p>High-contrast serif. Large uppercase titles, italic accents and roomy body text.</p></div><div class="ui"><h3>Components</h3><p><span style="background:var(--a);color:#000">Upload recipe</span><span>Submit</span><span>🔖 Bookmark</span></p><p><span style="min-width:320px;opacity:.6">Search for a recipe…</span></p><p><span>− 4 servings +</span><span>30 minutes</span></p><h3>Layout</h3><p>Generous section spacing, one centred title pattern and rounded cards.</p></div></div></section>
</div>`;
window.openUxExhibit=i=>{prev(i);if(window.UXD[i].id!=='recepd')return;const q=s=>r.querySelector(s),nav=q('.top');q('.x').remove();nav.insertAdjacentHTML('afterend',html());
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{root:r,threshold:.12});r.querySelectorAll('.rv').forEach(e=>io.observe(e));
q('.cmp input').oninput=e=>q('.cmp').style.setProperty('--p',e.target.value+'%');
r.onscroll=()=>{const y=r.scrollTop,b=q('.rc .bowl');if(!b)return;b.style.rotate=y*.25+'deg';const p=q('.pin'),st=q('.stick'),l=q('.lid2'),sc=q('.scr'),travel=Math.max(0,sc.offsetHeight-l.clientHeight);p.style.height=st.offsetHeight+travel*.45+'px';const n=Math.max(0,Math.min(1,(q('.top').getBoundingClientRect().bottom-p.getBoundingClientRect().top)/(travel*.45||1)));sc.style.translate=`0 ${-n*travel}px`;q('.bar i').style.width=n*100+'%';q('.stick').style.top=q('.top').offsetHeight+'px';};q('.scr').onload=r.onscroll;new ResizeObserver(()=>r.onscroll&&r.onscroll()).observe(q('.lid2'));r.onscroll()}})();

(()=>{const r=document.getElementById('ux'),prev=window.openUxExhibit,A='assets/w-';
const card=(c)=>`<div class="bk ${c}"><div><b>iwallet</b><span class="chipx"></span>Jane Doe &nbsp;•••• 3840</div><div><div class="stripe"></div><p style="padding:0 30px">Free debit card included</p></div></div>`;
const head=(k,t,p)=>`<div class="rv"><p class="k">${k}</p><h2>${t}</h2><p style="max-width:680px">${p}</p></div>`;
const img=n=>`<img src="${A+n}.webp" alt="iWallet ${n}">`;
const caps=[['Transfer in seconds','Recipient, amount, arrow. The most frequent task sits at the top of the action column.'],['Borrow with one field','A loan request asks only for the amount, so the decision stays simple.'],['Leave without friction','Closing an account is clear but protected: user and PIN must be confirmed.']];
const html=()=>`<div class="iw">
<section class="dk cv">${[[62,8,340],[-6,60,260],[44,70,160]].map(o=>`<div class="orb" style="left:${o[0]}%;top:${o[1]}%;width:${o[2]}px;height:${o[2]}px"></div>`).join('')}<p class="k" style="color:#35bdf5">UI/UX case study · 2026</p><h1>i<span>Wallet</span></h1><h2 style="font-weight:400;max-width:560px">Banking that shows your money first and the menus last.</h2><p style="max-width:460px">A minimalist digital bank: landing page, login and account dashboard. Logo, interface design and development by me.</p>${card('')}<div class="coin" style="right:6%;top:18%">€</div><div class="coin" style="right:40%;top:76%;animation-delay:-2s">€</div></section>
<section>${head('Overview','Money, without the noise','Banking products often hide the one thing people came for. iWallet is built around a single question: how much do I have, and what can I do with it? The answer is the balance in large type, a readable list of movements and three coloured actions.')}
<div class="cols3">${[['Product','A landing page that explains the bank, and a dashboard that runs the account.'],['Audience','People who want quick everyday banking without learning a complicated system.'],['Scope','Brand mark, information structure, screens, interactions and front-end code.']].map(a=>`<div class="tile rv"><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join('')}</div></section>
<section class="dk" style="overflow:clip"><h2>The full website</h2><div class="win"><div class="scrollw" aria-hidden="true"><div>${img('site')}</div><div>${img('site')}</div></div></div></section>
<section>${head('Problem and response','Every friction, balanced','Read it like a bank statement. These are design assumptions that shaped the work, not research results.')}<div style="margin-top:40px">${[['The balance is buried under menus.','It is the largest element on the dashboard.'],['Deposits and withdrawals look alike.','Labels, sign and colour separate them.'],['Actions are spread over many pages.','Transfer, loan and closing sit side by side.'],['Marketing pages talk in jargon.','Short headlines in plain language.']].map(a=>`<div class="tx rv"><b>− friction</b>${a[0]}</div><div class="tx p rv"><b>+ design</b>${a[1]}</div>`).join('')}</div></section>
<div class="pn dk" data-h="190"><div class="st"><p class="k" style="color:#35bdf5">Three core actions</p>${card('spin3')}<div class="cap" aria-live="polite"></div></div></div>
<section><div class="two3"><div class="rv dk" style="border-radius:40px;padding:44px"><p class="k" style="color:#35bdf5">Proto-persona</p><h2>The busy freelancer</h2><p>Gets paid irregularly and checks the account several times a week, often between other tasks.</p></div><div class="rv"><h3>Goals</h3><p>See the balance at once. Understand what came in and went out. Send money without retyping the obvious.</p><h3>Frustrations</h3><p>Slow logins, unclear transaction names, hidden totals.</p><h3>User flow</h3><p>Landing → Log in → Balance → Transfer or loan → Log out</p></div></div></section>
<div class="pn dk" data-h="200"><div class="st hz"><h2>Design process</h2><div class="trk">${[['Define','Listed what a person must do in an account and ranked it: check, send, borrow, close.'],['Structure','Split the product in two: a public site that explains and a private dashboard that acts.'],['Wireframe','Placed balance on top, movements on the wide left, actions stacked on the right.'],['Visual design','Deep-to-bright blue for trust, organic waves for the public site, one colour per action.'],['Develop','Built the interface with working login, transfers, loans and totals.']].map((a,i)=>`<div class="stp"><i>${i+1}</i><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join('')}</div></div></div>
<div class="pn" data-h="170"><div class="st"><h2>From door to dashboard</h2><p>Scroll to log in.</p><div class="mon">${img('login')}${img('dash')}</div><div class="neck"></div></div></div>
<section>${head('Try it','Feel the flow','A small demo made for this case study. Send an amount and watch the balance and the list respond.')}<div class="demo rv"><div class="tile"><h3>Transfer money</h3><input type="number" min="1" placeholder="Amount in €" aria-label="Amount in euros"><button class="send">Send →</button><p class="msg" aria-live="polite"></p></div><div class="tile"><span class="k">Current balance</span><div class="bal">3840 €</div><div class="list"><div class="mv"><span>Deposit</span><b>1300 €</b></div><div class="mv"><span>Withdrawal</span><b>−650 €</b></div></div></div></div></section>
<section>${head('Design system','A deck of colours','Blue carries the brand. Green, amber and red are saved for meaning.')}<div class="fan rv">${[['#030d38','#fff'],['#08227a','#fff'],['#1b3fd1','#fff'],['#35bdf5','#000'],['#f2b33d','#000'],['#2f9e44','#fff'],['#c8463d','#fff']].map((c,i)=>`<div style="background:${c[0]};color:${c[1]};--r:${(i-3)*7}deg">${c[0]}</div>`).join('')}</div><div class="two3 rv"><div style="font-size:200px;line-height:1">Aa</div><p>A humanist serif gives a bank a calm, editorial voice. Large figures for balances, regular weight for reading, bold only for actions. Rounded cards and pill buttons keep every touch target generous.</p></div></section>
</div>`;
window.openUxExhibit=i=>{prev(i);if(window.UXD[i].id!=='iwallet')return;const q=s=>r.querySelector(s),all=s=>[...r.querySelectorAll(s)];q('.x').remove();q('.top').insertAdjacentHTML('afterend',html());
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{root:r,threshold:.1});all('.iw .rv').forEach(e=>io.observe(e));
r.onscroll=()=>{if(!q('.iw'))return;const top=q('.top').getBoundingClientRect().bottom;all('.pn').forEach(p=>{p.style.height=p.dataset.h+'vh';const s=p.firstElementChild;s.style.top=q('.top').offsetHeight+'px';const n=Math.max(0,Math.min(1,(top-p.getBoundingClientRect().top)/(p.offsetHeight-s.offsetHeight)));p.style.setProperty('--p',n);const t=p.querySelector('.trk');if(t)t.style.translate=`${-n*Math.max(0,t.offsetWidth-r.clientWidth)}px 0`;const c=p.querySelector('.cap');if(c){const k=Math.min(2,Math.floor(n*3));if(c.dataset.k!=k){c.dataset.k=k;c.innerHTML=`<h3>${caps[k][0]}</h3><p>${caps[k][1]}</p>`}}})};r.onscroll();
let bal=3840;q('.send').onclick=()=>{const v=Math.round(+q('.demo input').value*100)/100,m=q('.msg');if(!(v>0)||v>bal){m.textContent='Enter an amount between 1 and '+bal+' €.';return}bal=Math.round((bal-v)*100)/100;q('.bal').textContent=bal+' €';q('.list').insertAdjacentHTML('afterbegin',`<div class="mv"><span>Transfer</span><b>−${v} €</b></div>`);m.textContent='Sent.';q('.demo input').value=''}}})();

(()=>{const r=document.getElementById('ux'),prev=window.openUxExhibit;
const head=(k,t,p)=>`<div class="rv"><p class="k">${k}</p><h2>${t}</h2><p style="max-width:680px">${p}</p></div>`;
const lum=h=>[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),cr=(a,b)=>{const x=lum(a),y=lum(b);return((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(1)};
const notes=[[0,'Hero','One promise and a huge vinyl set the mood before any menu is read.'],[.22,'Instruments','Black and white tiles let people browse by sound source. The active tile grows.'],[.43,'Genres','Vertical spines echo records on a shelf and keep many genres in one view.'],[.62,'Proof','Four large numbers give a quick sense of the catalogue (placeholder content).'],[.8,'Contact','A short form beside a map closes the journey.']];
const html=()=>`<div class="mo">
<section class="cv"><div class="lp"><span>Moodly</span></div><div class="bars"><i></i><i></i><i></i></div><div style="position:relative;max-width:640px"><p class="k">UI/UX case study · 2026</p><h1>Moodly</h1><h2 style="font-size:34px">Finding music by how it feels, not by what it is called.</h2></div><div class="meta">${[['Role','Logo, UI/UX design, development'],['Product','Music discovery website'],['Platform','Desktop web'],['Focus','Browsing by mood, instrument, genre']].map(a=>`<div><h3>${a[0]}</h3>${a[1]}</div>`).join('')}</div></section>
<div class="pn2"><div class="st2"><div class="br"><p>●●●</p><div class="vp"><img class="scr" src="assets/mo-site.webp" alt="Moodly website"></div></div><div class="nt"><p class="k">Annotated walkthrough</p>${notes.map(n=>`<div><h3>${n[1]}</h3><p>${n[2]}</p></div>`).join('')}</div></div></div>
<section class="lt">${head('Problem','How might we help someone choose music when they only know their mood?','The points below are working assumptions that framed the design. They have not yet been validated with users.')}<div class="g3m">${[['Blank search box','It asks for a name before the listener has one.'],['Flat genre lists','Long text lists look alike and carry no atmosphere.'],['No sense of place','It is easy to get lost after a few clicks.']].map(a=>`<div class="pane rv"><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join('')}</div></section>
<section class="lt" style="padding-top:0"><div class="g2m"><div class="rv pane" style="background:#111;color:#e0dfda"><p class="k">Proto-persona</p><h2>The mood listener</h2><p>Plays music while studying or designing. Chooses by energy level, rarely by artist.</p></div><div class="rv"><h3>Needs</h3><p>Start quickly, sample different sounds, keep a sense of where they are.</p><h3>Pains</h3><p>Too many options with no difference between them.</p><h3>Job to be done</h3><p>“When my mood changes, help me find a matching sound without thinking of a name.”</p></div></div></section>
<section class="lt">${head('Journey map','From restless to settled','A hypothesised journey for the proto-persona, used to decide what each section must do.')}<div class="jr rv"><table><tr>${['Arrive','Explore','Compare','Choose','Return'].map(x=>`<th>${x}</th>`).join('')}</tr><tr>${['Lands with a vague mood','Browses instruments','Opens genre spines','Settles on a direction','Comes back with a new mood'].map(x=>`<td>${x}</td>`).join('')}</tr><tr><td colspan="5"><svg viewBox="0 0 1000 110" preserveAspectRatio="none" aria-label="Expected feeling rises, dips at comparing, then rises"><path pathLength="1" d="M20 80C150 80 200 30 300 35S420 100 500 90S650 15 700 20S900 45 980 30"/></svg></td></tr><tr>${['Hero sets a tone','Large photos, little text','Risk: labels look alike','Clear active state','Familiar structure'].map(x=>`<td><b>Design:</b> ${x}</td>`).join('')}</tr></table></div></section>
<section>${head('Information architecture','One page, five stops','A shallow structure keeps every area one click from the top navigation.')}<div class="tree rv"><b>Moodly</b><div class="leafs">${[['Home','Vinyl hero<br>Tagline'],['Instruments','Violin<br>Drums<br>Piano<br>Guitar'],['Genres','Pop<br>Rock<br>R&amp;B'],['Stats','Artists<br>Archive<br>Users'],['Contact','Form<br>Map<br>Newsletter']].map(a=>`<section><div>${a[0]}</div><small>${a[1]}</small></section>`).join('')}</div></div></section>
<section>${head('Key interaction','The genre shelf','Press a spine. Only one opens at a time, so the choice stays focused while every alternative stays visible.')}<div class="sp rv">${['Pop','Rock','R&amp;B','Jazz','Classical'].map((g,i)=>`<button aria-pressed="${!i}">${g}</button>`).join('')}</div></section>
<section>${head('Design system','Pressed in three tones','Contrast ratios are calculated from these colours. WCAG AA asks for 4.5:1 for body text.')}<div class="lps rv">${['#2614c9','#8d81ff','#e0dfda','#0b0b0d'].map(c=>`<figure><i style="--c:${c}"></i><figcaption>${c}<br>on black ${cr(c,'#0b0b0d')}:1<br>on paper ${cr(c,'#e0dfda')}:1</figcaption></figure>`).join('')}</div><div class="g2m rv"><h2 style="font-size:180px;margin:0">Aa</h2><p><b>Display:</b> thin rounded letterforms that echo records.<br><b>Body:</b> a plain geometric sans for readability.<br><b>Spacing:</b> wide margins and one idea per section.</p></div></section>
<section class="lt">${head('Self-review','Side B: what I would improve','A heuristic review of the current design. These are the next iteration, not yet in the screens.')}${[['Contrast','Electric blue text on black is hard to read.','Use the lighter violet for text and keep the deep blue for surfaces.'],['Readability','The decorative face is used for long paragraphs.','Keep it for headings and set body text in a sans.'],['Content','Placeholder copy and repeated “rock music” labels.','Write real genre descriptions with unique names.'],['Spelling','“Intrumes” and “Massage”.','Correct to “Instruments” and “Message”.'],['Responsive','Only the desktop layout is designed.','Turn the shelf into a vertical accordion on phones.']].map(a=>`<div class="rev rv"><h3>${a[0]}</h3><span>${a[1]}</span><span><b>Next:</b> ${a[2]}</span></div>`).join('')}</section>
</div>`;
window.openUxExhibit=i=>{prev(i);if(window.UXD[i].id!=='modiy')return;const q=s=>r.querySelector(s),all=s=>[...r.querySelectorAll(s)];q('.x').remove();q('.top').insertAdjacentHTML('afterend',html());
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{root:r,threshold:.1});all('.mo .rv').forEach(e=>io.observe(e));
all('.sp button').forEach(b=>b.onclick=()=>all('.sp button').forEach(o=>o.setAttribute('aria-pressed',o===b)));

r.onscroll=()=>{if(!q('.mo'))return;q('.lp').style.rotate=r.scrollTop*.15+'deg';const p=q('.pn2'),sc=q('.scr'),h=q('.vp').clientHeight,H=sc.offsetHeight;q('.st2').style.top=q('.top').offsetHeight+'px';const n=Math.max(0,Math.min(1,(q('.top').getBoundingClientRect().bottom-p.getBoundingClientRect().top)/(p.offsetHeight-q('.st2').offsetHeight)));sc.style.translate=`0 ${-n*Math.max(0,H-h)}px`;const at=(n*(H-h)+h/2)/(H||1);let k=0;notes.forEach((o,j)=>{if(at>=o[0])k=j});if(n>.97)k=4;if(n<.03)k=0;all('.nt div').forEach((d,j)=>d.classList.toggle('on',j===k))};q('.scr').onload=r.onscroll;r.onscroll()}})();

(()=>{const r=document.getElementById('ux'),prev=window.openUxExhibit;
const box=(c,h,p)=>`<div class="bx2 ${c}"><h3>${h}</h3><p>${p}</p></div>`;
const notes=[[25,3,'Status filters','Done, in process and not complete come first, because progress is the first question.'],[36,45,'Project feed','Dated items in one column make deadlines easy to scan.'],[57,37,'Focus timer','Starting work happens on the same screen as choosing it.'],[87,56,'Task card','The only dark surface, so the eye lands on what to do next.']];
const html=()=>`<div class="ax">
<section class="axc"><div><p>UI/UX case study · 2026</p><h1>Axis</h1><h2 style="font-size:30px">A calm desk for a busy day.</h2><p>A productivity dashboard that gathers projects, focus time, calendar and tasks. Logo, design and development by me.</p></div><div class="asm">${['pf','ch','fd','tm','cl','tk'].map(n=>`<img class="${n}" src="assets/ax-${n}.webp" alt="">`).join('')}</div></section>
<section><h2>The challenge</h2><div class="bt">${box('','Problem','Projects, timers, calendars and to-dos usually live in separate tools, so planning a day means jumping between them.')}${box('y','Proto-persona','A team member with several deadlines who needs to know what is next. This is an assumption, not interview data.')}${box('d','Goal','Answer three questions at a glance: how am I doing, what is due, what do I do now?')}</div></section>
<section><h2>Inside the dashboard</h2><p>Press a marker to read the decision behind it.</p><div class="hot">${'<img src="assets/ax.webp" alt="Axis dashboard">'}${notes.map((n,i)=>`<button style="left:${n[0]}%;top:${n[1]}%" data-n="${i}" aria-label="${n[2]}">${i+1}</button>`).join('')}</div><div class="bx2 note" aria-live="polite" style="margin-top:18px"></div></section>
<section><h2>Try the flow</h2><p>A mini demo made for this case study: pick, focus, tick off.</p><div class="bt"><div class="bx2 w6" style="text-align:center"><div class="ring"><b>25:00</b></div><p><button class="go">Start focus</button></p></div><div class="bx2 d w6"><h3>Today <span class="pc">0%</span></h3><div class="pr"><i></i></div>${['Checking emails','Team meeting','Task number 45','Test complete'].map(t=>`<label><input type="checkbox"><span>${t}</span></label>`).join('')}</div></div></section>
<section><h2>Structure and system</h2><div class="bt">${box('w12','User flow','Check status → Pick a task → Start timer → Tick off → Review the week')}<div class="bx2 w8"><h3>Colour</h3><div style="display:flex;flex-wrap:wrap;gap:10px">${['#ffe99a','#ffffff','#d9d9d9','#5d5a57','#1f1f1f'].map(c=>`<span style="background:${c};width:96px;height:96px;border-radius:22px;border:1px solid #0002;display:flex;align-items:end;justify-content:center;font:11px monospace;color:${c>'#8'?'#000':'#fff'}">${c}</span>`).join('')}</div></div><div class="bx2 y"><h3>Type</h3><div style="font-size:84px;line-height:1">Aa</div>Rounded geometric sans. Big greeting, small quiet labels.</div></div></section>
<section><h2>What I would improve next</h2><div class="bt">${box('','Contrast','Percentages in white on pale yellow and grey are hard to read. Use dark text.')}${box('','Content','Replace placeholder project text with real titles and short summaries.')}${box('','Mobile','Stack the widgets so tasks and timer come first on a phone.')}</div></section></div>`;
let tm;window.__uxCleanup=()=>{clearInterval(tm);};
const dots=()=>{r.querySelectorAll('.sec-dots,.ux-bar').forEach(e=>e.remove());const h=[...r.querySelectorAll('.rc h2,.iw h2,.mo h2,.ax h2,.ar h2,.mp h2')].filter(e=>!/^Aa$/.test(e.textContent)&&!e.closest('.cv,.cov,.axc,.stp'));if(!h.length)return;const n=document.createElement('nav');n.className='sec-dots';n.setAttribute('aria-label','Sections');const list=[r.querySelector('.top'),...h];n.innerHTML=list.map((e,i)=>`<button data-s="${i}" aria-label="${i?e.textContent.trim():'Cover'}"><span>${i?e.textContent.trim():'Cover'}</span><i></i></button>`).join('');r.appendChild(n);r.querySelector('.top').insertAdjacentHTML('beforeend','<div class="ux-bar"></div>');n.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.s;if(!i)return r.scrollTo({top:0,behavior:'smooth'});const t=list[i].closest('.pn,.pn2')||list[i];t.scrollIntoView({behavior:'smooth'})};mark()};
const mark=()=>{const bs=r.querySelectorAll('.sec-dots button');if(!bs.length)return;let k=0;[...r.querySelectorAll('.rc h2,.iw h2,.mo h2,.ax h2,.ar h2,.mp h2')].filter(e=>!/^Aa$/.test(e.textContent)&&!e.closest('.cv,.cov,.axc,.stp')).forEach((e,i)=>{if(e.getBoundingClientRect().top<innerHeight*.55)k=i+1});bs.forEach((b,i)=>{b.classList.toggle('on',i===k);i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});const bar=r.querySelector('.ux-bar');if(bar)bar.style.width=r.scrollTop/(r.scrollHeight-r.clientHeight||1)*100+'%'};
r.addEventListener('scroll',mark,{passive:true});
window.openUxExhibit=i=>{clearInterval(tm);prev(i);const q=s=>r.querySelector(s),all=s=>[...r.querySelectorAll(s)];
if(window.UXD[i].id==='axis'){q('.x').remove();q('.top').insertAdjacentHTML('afterend',html());
const show=k=>{q('.note').innerHTML=`<h3>${k+1}. ${notes[k][2]}</h3>${notes[k][3]}`;all('[data-n]').forEach((b,j)=>b.setAttribute('aria-pressed',j===k))};all('[data-n]').forEach(b=>b.onclick=()=>show(+b.dataset.n));show(0);
q('.go').onclick=e=>{if(e.target.textContent!=='Start focus'){clearInterval(tm);e.target.textContent='Start focus';return}e.target.textContent='Pause';let left=+q('.ring').dataset.l||1500;tm=setInterval(()=>{if(!q('.ring'))return clearInterval(tm);left=left>0?left-1:1500;q('.ring').dataset.l=left;q('.ring b').textContent=String(left/60|0).padStart(2,'0')+':'+String(left%60).padStart(2,'0');q('.ring').style.setProperty('--t',(1500-left)/15)},1000)};
all('.ax input').forEach(c=>c.onchange=()=>{const p=all('.ax input:checked').length*25;q('.pr i').style.width=p+'%';q('.pc').textContent=p+'%'})}
dots()}})();

(()=>{const r=document.getElementById('ux'),prev=window.openUxExhibit;
const frame=(n,w,h,t)=>`<div class="scale" style="--w:${w};--h:${h}"><iframe src="games/${n}/index.html" title="${t}" allow="geolocation"></iframe></div>`;
const tri=a=>`<div class="tri">${a.map(x=>`<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`;
const G=[['guess','Guess','#f1e9d8','#3a3a3a','Find a secret number between 1 and 20.','Too high or too low after every guess, a falling score and a saved best for the session.','assets'],['dice','Pig dice','#c8e06a','#2f7d5c','Two players roll, hold and race to the target. Rolling a 1 loses the turn.','The active side, the die face and both totals are always visible.'],['sudoku','Sudoku','#e6c895','#63340f','Fill the grid on easy, medium or hard.','Number pad, erase, reset and check sit beside the board.'],['tictactoe','Tic tac toe','#b9d4ff','#31456a','Two players take turns to line up three marks.','The board and the game status update after every move.']];
const arcade=p=>{const T=[p.shots[2].src,p.shots[1].src,p.shots[0].src,'games/tictactoe/thumb.jpg'];
const art=k=>T[k]?`<img src="${T[k]}" alt="">`:`<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#31456a"/><path d="M68 12v66M92 12v66M44 34h72M44 56h72" stroke="#f3e9d8" stroke-width="3"/><path d="M48 16l14 14M62 16L48 30M98 60l14 14M112 60L98 74" stroke="#ff7aa8" stroke-width="5"/><circle cx="80" cy="45" r="8" fill="none" stroke="#7fe0e8" stroke-width="5"/></svg>`;
return `<div class="gr"><section class="room"><div class="con"><i class="sc a"></i><i class="sc b"></i><i class="sc c"></i><i class="sc d"></i><div class="bez"><div class="slotg"></div></div><div class="chin"><div class="led"></div><div class="ginfo" aria-live="polite"><h3>${G[0][1]}</h3><p>${G[0][4]}</p></div><div class="grill"></div></div></div>
<div class="rack"><h1>Arcade</h1><p>Pick a cartridge</p>${G.map((g,k)=>`<button data-g="${k}" aria-label="Play ${g[1]}"><span class="lbl">${art(k)}<b>${g[1]}</b></span></button>`).join('')}</div></section>
<section class="about"><div><h2>Four games, one idea</h2><p>Small browser games I designed and coded, each with its own palette so it is remembered at a glance.</p></div>${[['Learn in seconds','One screen per game. The controls explain the rule.'],['Always answer','Every action changes a message, a score or a turn.'],['Next iteration','Touch layouts, keyboard play and screen reader messages.']].map(a=>`<div><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join('')}</section></div>`};
r.addEventListener('click',e=>{const b=e.target.closest('.gr [data-g]');if(b){const g=G[+b.dataset.g];r.querySelector('.ginfo').innerHTML=`<h3>${g[1]}</h3><p>${g[4]}</p>`}});
const maply=p=>`<div class="mp"><section class="mpc"><svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-20 520C160 500 120 330 300 340S420 470 560 390S600 130 760 170S900 60 1020 40"/></svg><div style="position:relative"><p>UI/UX case study · design and code by me</p><h1>Map<b>ly</b></h1><h2>Your workouts, where they happened.</h2></div><img class="shot3" src="${p.shots[0].src}" alt="Maply design"></section>
<section><h2>Why a map?</h2>${tri([['Problem','A distance and a time say little without the place.'],['Proto-persona','A casual runner or cyclist who wants a simple log. An assumption, not interview data.'],['Solution','Click where you were, add a few numbers and the workout stays on the map.']])}</section>
<section><h2>Five steps to a saved run</h2><div class="st3">${['Allow location','Click the map','Pick a type','Add distance, time, cadence','Save, edit or delete'].map((t,i)=>`<div><b>${i+1}</b>${t}</div>`).join('')}</div></section>
<section><h2>Use the real app</h2><p>This is the working build. It needs internet for the map and permission to use your location. Entries stay in your browser.</p><div class="win2">${frame('map',2016,1043,'Maply app')}</div></section>
<section><h2>Next iteration</h2>${tri([['No location','Offer city search when permission is denied.'],['Feedback','Show errors inside the form instead of pop-ups.'],['Mobile','Turn the side panel into a bottom sheet.']])}</section></div>`;
const fit=()=>r.querySelectorAll('.scale').forEach(e=>e.firstElementChild.style.transform=`scale(${e.clientWidth/parseFloat(e.style.getPropertyValue('--w'))})`);
new ResizeObserver(fit).observe(r);
window.openUxExhibit=i=>{prev(i);const p=window.UXD[i];if(p.id!=='games'&&p.id!=='maply')return;const q=s=>r.querySelector(s),all=s=>[...r.querySelectorAll(s)];r.onscroll=null;q('.x').remove();q('.top').insertAdjacentHTML('afterend',p.id==='games'?arcade(p):maply(p));
if(p.id==='games'){const go=k=>{q('.slotg').innerHTML=frame(G[k][0],1366,768,G[k][1]);all('[data-g]').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));fit()};all('[data-g]').forEach(b=>b.onclick=()=>go(+b.dataset.g));go(0)}fit();
r.querySelector('.sec-dots')?.remove()}})();

(()=>{
  const r = document.getElementById('ux');
  const prev = window.openUxExhibit;

  const lum = h => [1,3,5].map(i => {
    const v = parseInt(h.slice(i, i+2), 16) / 255;
    return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
  }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  const cr = (a, b) => {
    const x = lum(a), y = lum(b);
    return ((Math.max(x, y) + .05) / (Math.min(x, y) + .05)).toFixed(1) + ':1';
  };

  /* Procedural High-Craft Book Cover Painter for Visual Floating Books & Mini Screens */
  function paintCover(canvas, spec) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = 240, H = canvas.height = 360;
    ctx.fillStyle = spec.bg; ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.28)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = spec.pri; ctx.globalAlpha = .45; ctx.lineWidth = 2; ctx.strokeRect(14, 14, W - 28, H - 28); ctx.globalAlpha = 1;
    // Motif
    ctx.strokeStyle = spec.acc; ctx.fillStyle = spec.acc; ctx.lineWidth = 2.5;
    if (spec.k === 0) { for (let rad = 16; rad <= 52; rad += 11) { ctx.beginPath(); ctx.arc(120, 108, rad, 0, 6.283); ctx.stroke(); } }
    else if (spec.k === 1) { for (let i = 0; i < 6; i++) ctx.fillRect(68, 72 + i * 13, 104, i % 2 ? 4 : 8); }
    else { ctx.beginPath(); ctx.arc(120, 120, 44, Math.PI, 0); ctx.fill(); ctx.fillStyle = spec.pri; ctx.fillRect(58, 120, 124, 3); }
    ctx.fillStyle = spec.pri; ctx.textAlign = 'center';
    ctx.font = '600 11px "JetBrains Mono",monospace'; ctx.fillText('VOL. ' + spec.num, 120, 38);
    ctx.font = '700 22px "Cinzel",Georgia,serif';
    spec.title.split('\n').forEach((ln, idx) => ctx.fillText(ln, 120, 212 + idx * 26));
    ctx.fillStyle = spec.acc; ctx.fillRect(98, 268, 44, 2.5);
    ctx.fillStyle = spec.pri; ctx.globalAlpha = .85;
    ctx.font = '600 10px "Plus Jakarta Sans",sans-serif'; ctx.fillText(spec.author.toUpperCase(), 120, 326); ctx.globalAlpha = 1;
    // Spine crease highlight
    const h = ctx.createLinearGradient(0, 0, W, 0);
    h.addColorStop(0, 'rgba(0,0,0,.52)'); h.addColorStop(.04, 'rgba(255,255,255,.16)'); h.addColorStop(.08, 'rgba(0,0,0,.28)'); h.addColorStop(.14, 'rgba(0,0,0,0)');
    ctx.fillStyle = h; ctx.fillRect(0, 0, W, H);
  }

  const COVERS = [
    { num: '01', title: 'ATOMIC\nHABITS', author: 'James Clear', bg: '#d8c9b2', pri: '#1c1512', acc: '#a87020', k: 0 },
    { num: '16', title: 'MASTERY', author: 'Robert Greene', bg: '#b88632', pri: '#1a120e', acc: '#591114', k: 1 },
    { num: '13', title: 'MEDITATIONS', author: 'Marcus Aurelius', bg: '#161413', pri: '#e8dac6', acc: '#c96528', k: 2 },
    { num: '02', title: 'DEEP\nWORK', author: 'Cal Newport', bg: '#cf9329', pri: '#17120e', acc: '#8f2414', k: 1 },
    { num: '11', title: '48 LAWS', author: 'Robert Greene', bg: '#731310', pri: '#d9b664', acc: '#101c36', k: 2 }
  ];

  const ART = {
    dark: {
      src: 'games/keymode/dark.html',
      kicker: 'Art Direction 01 · Nocturnal Archive',
      em: 'The Nocturnal Archive',
      sub: 'A tungsten-lit 3D bookstore in your hand — 36 curated volumes, physical shelf physics, and zero spreadsheet clutter.',
      specs: [['Role', 'Lead UI/UX + Code'], ['Engine', 'Three.js + GSAP'], ['Scope', '36 Volumes · Dark']],
      layers: [
        ['04', 'Thumb-Zone Chrome', 'Floating frosted dock + swipe-to-dismiss sheets keep every control within 48px thumb reach.'],
        ['03', 'Editorial Surface', 'Procedural canvas covers, Core Principle cards & Night/Amber/Sepia sample reader.'],
        ['02', '3D Spatial Bookcase', 'Three.js 36-spine walnut shelf with hover-peek physics, wall clock & live pull-cord.'],
        ['01', 'Nocturnal Atmosphere', 'Obsidian ground, warm tungsten pendant light dimmer & synthesized Web Audio clicks.']
      ],
      spines: [
        ['#050102', 'Obsidian', '#f0e2ce', 240],
        ['#380a0e', 'Oxblood', '#f0e2ce', 268],
        ['#541016', 'Crimson', '#f0e2ce', 252],
        ['#ffae2b', 'Tungsten', '#1a0904', 282],
        ['#f0e2ce', 'Parchment', '#1a0904', 236]
      ],
      typeAa: 'Aa',
      typeInfo: 'Cinzel · Cormorant Garamond\nPlus Jakarta Sans · JetBrains Mono\n36 Procedural Canvas Covers · 0 KB Assets'
    },
    light: {
      src: 'games/keymode/light.html',
      kicker: 'Art Direction 02 · Implemented Persian RTL',
      em: 'Warm Editorial RTL',
      sub: 'The shipped daylight evolution — sunlit parchment, 46.5° animated book-page hero, Mood Oracle & personal Reading OS.',
      specs: [['Role', 'Lead UI/UX + RTL'], ['Contrast', '13.9:1 WCAG AAA'], ['Scope', 'Shipped · Light RTL']],
      layers: [
        ['04', 'RTL Thumb Navigation', 'Logical RTL bottom bar with badge sync, safe-area insets & fullscreen 3D library tab.'],
        ['03', 'Reading Telemetry OS', 'Daily page-fan, monthly pearls, 24h reading clock & taped-card Reflection Journal.'],
        ['02', 'Sunlit Page + Oracle', '46.5° animated page hero with highlighter sync, Mood Compass & Keymode Oracle picker.'],
        ['01', 'Daylight Parchment', 'Warm #F6EFE4 paper ground + venetian sunbeams engineered for zero eye strain.']
      ],
      spines: [
        ['#f6efe4', 'Parchment', '#24170f', 240],
        ['#efe3d2', 'Sand Card', '#24170f', 260],
        ['#d8b88c', 'Warm Brass', '#24170f', 248],
        ['#915f34', 'Ochre Ink', '#fbf5ec', 282],
        ['#3b2a1e', 'Walnut', '#fbf5ec', 266]
      ],
      typeAa: 'آب',
      typeInfo: 'Doran · IBM Plex Sans Arabic\nCormorant Garamond · Native RTL\n13.9:1 Daylight Contrast · Lazy 3D Tab'
    }
  };

  let mode = 'dark', activeLayer = 2, zGap = 54, miniRt = 'night', miniPages = 14, toastTm = null, moveFn = null;

  function toast(root, msg) {
    const t = root.querySelector('#kmvToast');
    if (!t) return;
    t.textContent = msg; t.classList.add('kmv-on');
    clearTimeout(toastTm); toastTm = setTimeout(() => t.classList.remove('kmv-on'), 1700);
  }

  function fanSvg(pg, isDark) {
    const cx = 80, cy = 64; let out = '';
    for (let i = 0; i < 20; i++) {
      const th = (i + .5) / 20 * Math.PI, c = Math.cos(th), sn = Math.sin(th);
      const r1 = 20, r2 = i < pg ? 56 : 48;
      const col = i < pg ? (i === pg - 1 ? (isDark ? '#ffae2b' : '#c8923f') : (isDark ? '#f2e5d2' : '#3b2a1e')) : 'rgba(145,95,52,.25)';
      out += `<line x1="${(cx + r1 * c).toFixed(1)}" y1="${(cy - r1 * sn).toFixed(1)}" x2="${(cx + r2 * c).toFixed(1)}" y2="${(cy - r2 * sn).toFixed(1)}" stroke="${col}" stroke-width="${i === pg - 1 ? 2.6 : 1.7}" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 160 72" style="width:100%;max-width:168px;display:block">${out}<text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="currentColor" font-family="Cormorant Garamond,serif" font-size="18" font-weight="700">${pg}/20</text></svg>`;
  }

  function renderKeymode(nextMode, flash) {
    mode = nextMode;
    miniRt = mode === 'dark' ? 'night' : 'sepia';
    const d = ART[mode];
    const root = r.querySelector('.kmv-root');
    if (!root) return;
    root.dataset.art = mode;

    root.innerHTML = `
      <div class="kmv-eclipse" id="kmvEclipse"></div>
      <div class="kmv-toast" id="kmvToast" role="status" aria-live="polite"></div>

      <!-- ACT I: FULL-BLEED SCULPTURAL HERO + LIVE PHONE + FLOATING 3D COVERS -->
      <header class="kmv-hero" id="kmvHero">
        <div class="kmv-wm" aria-hidden="true">KEYMODE</div>
        <div class="kmv-atmos" aria-hidden="true"></div>

        <div class="kmv-hero-grid">
          <div>
            <p class="kmv-kicker">${d.kicker}</p>
            <h1 class="kmv-h1">Keymode<em>${d.em}</em></h1>
            <p class="kmv-sub">${d.sub}</p>

            <div class="kmv-dial" data-pos="${mode}" role="tablist" aria-label="Switch Keymode Art Direction">
              <span class="kmv-dial-thumb" aria-hidden="true"></span>
              <button class="kmv-dial-btn" role="tab" data-kmv-mode="dark" aria-selected="${mode === 'dark'}">
                <b>☾ Nocturnal</b><small>Dark 3D Concept</small>
              </button>
              <button class="kmv-dial-btn" role="tab" data-kmv-mode="light" aria-selected="${mode === 'light'}">
                <b>☀ Editorial</b><small>Light Implemented</small>
              </button>
            </div>

            <div class="kmv-specs">
              ${d.specs.map(s => `<div><span>${s[0]}</span><b>${s[1]}</b></div>`).join('')}
            </div>
          </div>

          <div class="kmv-stage" id="kmvStage">
            <div class="kmv-float-book kmv-fb-1" data-p="18"><canvas data-cov="0"></canvas></div>
            <div class="kmv-float-book kmv-fb-2" data-p="-22"><canvas data-cov="1"></canvas></div>
            <div class="kmv-float-book kmv-fb-3" data-p="12"><canvas data-cov="2"></canvas></div>

            <div class="kmv-device-wrap">
              <div class="kmv-phone">
                <div class="kmv-phone-in">
                  <iframe id="kmvFrame" src="${d.src}" title="Keymode ${mode} live prototype"></iframe>
                </div>
              </div>
              <div class="kmv-live-cap">
                <i></i><span>Interactive Live Build — Tap &amp; Drag</span>
                <button class="kmv-reload" id="kmvReload" title="Reload prototype">↻</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- ACT II: EXPLODED 3D GLASSMORPHIC UI LAYER STACK -->
      <section class="kmv-sec kmv-sec-alt">
        <div class="kmv-sec-top">
          <div>
            <p class="kmv-sec-tag">01 · Spatial UI Architecture</p>
            <h2 class="kmv-sec-h">Exploded Interface Layers</h2>
          </div>
          <p class="kmv-sec-tag" style="color:var(--kv-muted)">Drag Z-Depth · Click Any Glass Plate</p>
        </div>

        <div class="kmv-explode-grid">
          <div class="kmv-iso-stage">
            <div class="kmv-iso-stack" id="kmvIsoStack" style="--kz:${zGap}px">
              <!-- Layer 0: Atmosphere -->
              <div class="kmv-layer kmv-l0${activeLayer === 3 ? ' kmv-active' : ''}" data-li="0" data-lbtn="3" style="--li:0">
                <span class="kmv-layer-num">01 // ATMOSPHERE</span>
                <div style="margin:auto;text-align:center;font:600 11px var(--kv-mono);letter-spacing:.16em;color:var(--kv-ac)">${mode === 'dark' ? 'TUNGSTEN LAMP + GRAIN' : 'PARCHMENT + SUNBEAMS'}</div>
              </div>
              <!-- Layer 1: Spatial Canvas -->
              <div class="kmv-layer${activeLayer === 2 ? ' kmv-active' : ''}" data-li="1" data-lbtn="2" style="--li:1">
                <span class="kmv-layer-num">02 // SPATIAL</span>
                <div class="kmv-l1-shelf" style="margin:auto 0">
                  <i style="--h:76%;--c:#cbbba2"></i><i style="--h:92%;--c:#c98e26"></i><i style="--h:68%;--c:#5e1418"></i>
                  <i style="--h:86%;--c:#d4c6b0"></i><i style="--h:72%;--c:#1a2436"></i><i style="--h:88%;--c:#b08030"></i>
                </div>
              </div>
              <!-- Layer 2: Content Surface -->
              <div class="kmv-layer${activeLayer === 1 ? ' kmv-active' : ''}" data-li="2" data-lbtn="1" style="--li:2">
                <span class="kmv-layer-num">03 // CONTENT</span>
                <div class="kmv-l2-cards">
                  <div class="kmv-l2-card"><span></span><small></small></div>
                  <div class="kmv-l2-card"><span></span><small></small></div>
                  <div class="kmv-l2-card"><span></span><small></small></div>
                  <div class="kmv-l2-card"><span></span><small></small></div>
                </div>
              </div>
              <!-- Layer 3: Thumb Chrome -->
              <div class="kmv-layer${activeLayer === 0 ? ' kmv-active' : ''}" data-li="3" data-lbtn="0" style="--li:3">
                <span class="kmv-layer-num">04 // CHROME</span>
                <div class="kmv-l3-sheet">
                  <div style="height:4px;width:36px;border-radius:99px;background:var(--kv-line);margin:0 auto"></div>
                  <div style="height:26px;border-radius:8px;background:var(--kv-ac)"></div>
                  <div class="kmv-l3-nav"><i></i><i></i><i></i><i></i></div>
                </div>
              </div>
            </div>
          </div>

          <div class="kmv-iso-panel">
            <div class="kmv-z-slider">
              <span>Explode Z-Depth</span>
              <input id="kmvZRange" type="range" min="10" max="76" value="${zGap}" aria-label="Explode 3D layers">
              <span id="kmvZVal">${zGap}px</span>
            </div>
            <div class="kmv-layer-list" role="tablist">
              ${d.layers.map((l, k) => `
                <button class="kmv-layer-btn" role="tab" data-lpick="${k}" aria-selected="${k === activeLayer}">
                  <b>${l[0]}</b>
                  <span><strong>${l[1]}</strong><small>${l[2]}</small></span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ACT III: 4-SCREEN VISUAL PERSPECTIVE GALLERY -->
      <section class="kmv-sec">
        <div class="kmv-sec-top">
          <div>
            <p class="kmv-sec-tag">02 · Key Flows in Perspective</p>
            <h2 class="kmv-sec-h">Four Touchpoints, One Rhythm</h2>
          </div>
          <p class="kmv-sec-tag" style="color:var(--kv-muted)">Interactive Mini-Screens · Zero Static Boxes</p>
        </div>

        <div class="kmv-gallery">
          <!-- Screen 1: Entry -->
          <div class="kmv-shot">
            <div class="kmv-mini-dev"><div class="kmv-mini-scr">
              <div class="kmv-ms-top"><span>KEYMODE</span><span>${mode === 'dark' ? '☾ LAMP' : 'کیمود'}</span></div>
              <div class="kmv-ms-cover"><canvas data-cov="0"></canvas></div>
              <div style="text-align:center"><b style="font:600 15px var(--kv-serif);display:block">Atomic Habits</b><span style="font:600 8.5px var(--kv-mono);color:var(--kv-ac)">${mode === 'dark' ? '3D PEDESTAL HERO' : '46.5° SUNLIT PAGE'}</span></div>
              <div class="kmv-ms-cta">${mode === 'dark' ? 'Open Dossier' : 'مشاهده پرونده'}</div>
            </div></div>
            <div class="kmv-shot-cap"><b>01 · Spatial Entry</b><span>Tactile hero replaces ad banners</span></div>
          </div>

          <!-- Screen 2: Discovery -->
          <div class="kmv-shot">
            <div class="kmv-mini-dev"><div class="kmv-mini-scr">
              <div class="kmv-ms-top"><span>EXPLORE</span><span>36 VOLS</span></div>
              <div class="kmv-ms-pill-row">
                <span class="kmv-ms-pill">Habits</span><span class="kmv-ms-pill">Focus</span><span class="kmv-ms-pill">Stoic</span>
              </div>
              <div class="kmv-ms-grid">
                <div class="kmv-ms-bcard"><canvas data-cov="3"></canvas><span>Deep Work</span></div>
                <div class="kmv-ms-bcard"><canvas data-cov="4"></canvas><span>48 Laws</span></div>
              </div>
              <div class="kmv-ms-cta">${mode === 'dark' ? '7 Knowledge Pillars' : '✦ قرعه‌ی کیمود'}</div>
            </div></div>
            <div class="kmv-shot-cap"><b>02 · Intuition Discovery</b><span>Moods, 7 pillars &amp; 3D spines</span></div>
          </div>

          <!-- Screen 3: Interactive Reader -->
          <div class="kmv-shot">
            <div class="kmv-mini-dev"><div class="kmv-mini-scr">
              <div class="kmv-ms-top"><span>READER</span><span>PG 02/04</span></div>
              <div class="kmv-ms-reader" id="kmvMiniReader" data-rt="${miniRt}">
                <span style="font:700 8px var(--kv-mono);opacity:.7;text-transform:uppercase">Core Principle</span>
                <p style="font:italic 13px/1.45 var(--kv-serif);margin:6px 0">“You fall to the level of your systems.”</p>
                <span style="font:600 8px var(--kv-mono);opacity:.6">Tap theme below ↓</span>
              </div>
              <div class="kmv-ms-rbtns">
                <button class="kmv-ms-rbtn" data-mrt="night" aria-pressed="${miniRt === 'night'}">Night</button>
                <button class="kmv-ms-rbtn" data-mrt="amber" aria-pressed="${miniRt === 'amber'}">Amber</button>
                <button class="kmv-ms-rbtn" data-mrt="sepia" aria-pressed="${miniRt === 'sepia'}">Sepia</button>
              </div>
            </div></div>
            <div class="kmv-shot-cap"><b>03 · Adaptive Reader</b><span>Live Night · Amber · Sepia test</span></div>
          </div>

          <!-- Screen 4: Reading OS & Seal -->
          <div class="kmv-shot">
            <div class="kmv-mini-dev"><div class="kmv-mini-scr">
              <div class="kmv-ms-top"><span>MY SHELF</span><span>OS</span></div>
              <div class="kmv-ms-telemetry">
                <div id="kmvMiniFan">${fanSvg(miniPages, mode === 'dark')}</div>
                <input id="kmvMiniRange" type="range" min="2" max="20" value="${miniPages}" style="width:92%;accent-color:var(--kv-ac);cursor:pointer" aria-label="Adjust daily pages">
                <div class="kmv-ms-tape">“Hold one principle through one ordinary day.”</div>
              </div>
              <div class="kmv-ms-cta">${mode === 'dark' ? 'Wax-Seal Checkout' : 'دفتر تأمل‌ها'}</div>
            </div></div>
            <div class="kmv-shot-cap"><b>04 · Retention OS</b><span>Drag fan · Taped journal notes</span></div>
          </div>
        </div>
      </section>

      <!-- ACT IV: 3-PHONE SYNCHRONIZED SPLIT MORPH (DARK ⇄ LIGHT) -->
      <section class="kmv-sec kmv-sec-alt">
        <div class="kmv-sec-top">
          <div>
            <p class="kmv-sec-tag">03 · Dual Art Direction Morph</p>
            <h2 class="kmv-sec-h">Drag Dark Concept ⇄ Shipped Light RTL</h2>
          </div>
          <p class="kmv-sec-tag" style="color:var(--kv-muted)">Same UX DNA · Two Complete Worlds</p>
        </div>

        <div class="kmv-morph" id="kmvMorph" style="--kv-split:50%">
          <!-- Dark World -->
          <div class="kmv-mpane kmv-mp-dk">
            <div class="kmv-mp-head"><span>☾ ART 01 // DARK NOCTURNAL</span><span>WEBGL + TUNGSTEN</span></div>
            <div class="kmv-trio">
              <div class="kmv-tphone">
                <div class="kmv-tp-bar"><span>EXPLORE</span><span>36</span></div>
                <div class="kmv-tp-box"><b style="font:600 13px var(--kv-serif)">7 Pillars</b><span style="font:600 9px var(--kv-mono);color:#ffae2b">Instant Filter</span></div>
                <div class="kmv-tp-btn">Browse Spines</div>
              </div>
              <div class="kmv-tphone">
                <div class="kmv-tp-bar"><span>KEYMODE</span><span>☾ ON</span></div>
                <div class="kmv-tp-box">
                  <div style="width:52px;height:74px;border-radius:3px 6px 6px 3px;background:linear-gradient(135deg,#e2d3bc,#b89c74);color:#1a0904;display:grid;place-items:center;font:700 8px var(--kv-cinz);transform:rotateY(-18deg);box-shadow:-8px 10px 16px #0008">3D<br>BOOK</div>
                  <span style="font:600 8.5px var(--kv-mono);color:#ffae2b">36-VOLUME SHELF</span>
                </div>
                <div class="kmv-tp-btn">Open Dossier</div>
              </div>
              <div class="kmv-tphone">
                <div class="kmv-tp-bar"><span>SHELF</span><span>SEAL</span></div>
                <div class="kmv-tp-box"><b style="font:600 13px var(--kv-serif)">Wax Seal</b><span style="font:600 9px var(--kv-mono);color:#ffae2b">1-Sheet Pay</span></div>
                <div class="kmv-tp-btn">Place Order</div>
              </div>
            </div>
            <div class="kmv-mp-head"><span>#050102 · #380A0E · #FFAE2B</span><span>NIGHT STUDY</span></div>
          </div>

          <!-- Light World -->
          <div class="kmv-mpane kmv-mp-lt">
            <div class="kmv-mp-head"><span>DAYLIGHT RTL · 13.9:1 AAA</span><span>☀ ART 02 // LIGHT IMPLEMENTED</span></div>
            <div class="kmv-trio">
              <div class="kmv-tphone">
                <div class="kmv-tp-bar"><span>کاوش</span><span>۳۶ جلد</span></div>
                <div class="kmv-tp-box"><b style="font:700 13px var(--kv-sans)">قرعه کیمود</b><span style="font:600 9px var(--kv-mono);color:#915f34">Mood Compass</span></div>
                <div class="kmv-tp-btn">مشاهده اطلس</div>
              </div>
              <div class="kmv-tphone">
                <div class="kmv-tp-bar"><span>KEYMODE</span><span>کیمود</span></div>
                <div class="kmv-tp-box">
                  <div style="width:74px;height:66px;border-radius:4px;background:#fffdf8;border:1px solid rgba(145,95,52,.28);transform:rotate(12deg) skewX(-8deg);padding:8px;display:flex;flex-direction:column;justify-content:center;gap:5px;box-shadow:-6px 10px 16px rgba(72,44,20,.18)">
                    <i style="display:block;height:6px;background:rgba(196,156,106,.8);border-radius:2px"></i>
                    <i style="display:block;height:6px;width:72%;background:rgba(196,156,106,.65);border-radius:2px"></i>
                  </div>
                  <span style="font:600 8.5px var(--kv-mono);color:#915f34">46.5° SUNLIT PAGE</span>
                </div>
                <div class="kmv-tp-btn">مشاهده پرونده</div>
              </div>
              <div class="kmv-tphone">
                <div class="kmv-tp-bar"><span>قفسه‌ام</span><span>OS</span></div>
                <div class="kmv-tp-box"><b style="font:700 13px var(--kv-sans)">دفتر تأمل‌ها</b><span style="font:600 9px var(--kv-mono);color:#915f34">Fan + 24h Clock</span></div>
                <div class="kmv-tp-btn">کتابخانه سه‌بعدی</div>
              </div>
            </div>
            <div class="kmv-mp-head"><span>SUNLIT STUDIO</span><span>#F6EFE4 · #915F34 · #3B2A1E</span></div>
          </div>

          <div class="kmv-split-bar"><div class="kmv-split-knob">⇄</div></div>
          <input class="kmv-split-rng" id="kmvSplit" type="range" min="8" max="92" value="50" aria-label="Drag to morph Dark and Light UI">
        </div>
      </section>

      <!-- ACT V: HARDCOVER BOOK-SPINE PALETTE + TYPE SCULPTURE + WAX SEAL -->
      <section class="kmv-sec">
        <div class="kmv-sec-top">
          <div>
            <p class="kmv-sec-tag">04 · Design System &amp; Production</p>
            <h2 class="kmv-sec-h">Cloth-Bound Tokens &amp; Shipped Craft</h2>
          </div>
          <p class="kmv-sec-tag" style="color:var(--kv-muted)">Click Any Spine to Copy Hex</p>
        </div>

        <div class="kmv-sys-row">
          <div class="kmv-shelf-box">
            <div class="kmv-spines">
              ${d.spines.map(s => `
                <button class="kmv-spine" data-copy="${s[0]}" style="--sb:${s[0]};--sf:${s[2]};--sh:${s[3]}px" aria-label="Copy ${s[0]}">
                  <span class="kmv-sp-cr">${cr(s[0], s[2])}</span>
                  <span class="kmv-sp-nm">${s[1]}</span>
                  <span class="kmv-sp-hx">${s[0]}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="kmv-type-sculp">
            <div class="kmv-big-aa">
              <b>${d.typeAa}</b>
              <span>${d.typeInfo.replace(/\n/g, '<br>')}</span>
            </div>
            <div class="kmv-end-seal">
              <svg style="width:76px;height:76px;flex:none" viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="54" fill="none" stroke="var(--kv-ac)" stroke-width="2" stroke-dasharray="4 4"/>
                <circle cx="60" cy="60" r="44" fill="var(--kv-bg2)" stroke="var(--kv-ac)" stroke-width="1.5"/>
                <text x="60" y="56" text-anchor="middle" fill="var(--kv-ac)" font-family="Cinzel,serif" font-size="13" font-weight="700" letter-spacing="2">KEYMODE</text>
                <text x="60" y="72" text-anchor="middle" fill="var(--kv-muted)" font-family="JetBrains Mono,monospace" font-size="8.5" letter-spacing="1.5">LIVE</text>
              </svg>
              <a class="kmv-seal-btn" href="https://keymode.com/books" target="_blank" rel="noopener">Visit keymode.com/books ↗</a>
            </div>
          </div>
        </div>
      </section>

      <!-- FLOATING FROSTED ECLIPSE DOCK (ALWAYS REACHABLE, ZERO TOP CLUTTER) -->
      <div class="kmv-dock-wrap">
        <div class="kmv-dock" role="tablist" aria-label="Quick Theme Switch">
          <button class="kmv-dock-btn" role="tab" data-kmv-mode="dark" aria-selected="${mode === 'dark'}">☾ Nocturnal</button>
          <button class="kmv-dock-btn" role="tab" data-kmv-mode="light" aria-selected="${mode === 'light'}">☀ Editorial RTL</button>
          <span class="kmv-dock-sep" aria-hidden="true"></span>
          <a class="kmv-dock-link" href="https://keymode.com/books" target="_blank" rel="noopener">LIVE ↗</a>
        </div>
      </div>
    `;

    // Paint all procedural covers on canvases
    root.querySelectorAll('canvas[data-cov]').forEach(cv => {
      paintCover(cv, COVERS[+cv.dataset.cov % COVERS.length]);
    });

    if (flash) {
      const ec = root.querySelector('#kmvEclipse');
      if (ec) { ec.classList.remove('kmv-go'); void ec.offsetWidth; ec.classList.add('kmv-go'); }
    }

    // Subtle mouse parallax on floating 3D books in Hero
    const heroEl = root.querySelector('#kmvHero');
    if (moveFn && heroEl) heroEl.removeEventListener('pointermove', moveFn);
    if (heroEl && matchMedia('(hover:hover)').matches) {
      moveFn = e => {
        const b = heroEl.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width - .5;
        const ny = (e.clientY - b.top) / b.height - .5;
        root.querySelectorAll('.kmv-float-book').forEach(el => {
          const p = +el.dataset.p || 16;
          el.style.marginLeft = (nx * p).toFixed(1) + 'px';
          el.style.marginTop = (ny * p).toFixed(1) + 'px';
        });
      };
      heroEl.addEventListener('pointermove', moveFn, { passive: true });
    }

    // Mode switchers (Hero dial + Floating dock)
    root.querySelectorAll('[data-kmv-mode]').forEach(btn => {
      btn.onclick = () => {
        const next = btn.dataset.kmvMode;
        if (next === mode) return;
        const y = r.scrollTop;
        renderKeymode(next, true);
        r.scrollTop = y;
      };
    });

    // Reload iframe
    const rl = root.querySelector('#kmvReload');
    if (rl) rl.onclick = () => { const f = root.querySelector('#kmvFrame'); if (f) f.src = d.src + '?r=' + Date.now(); };

    // Exploded 3D Layer Stack interactions
    const zRng = root.querySelector('#kmvZRange'), zVal = root.querySelector('#kmvZVal'), stackEl = root.querySelector('#kmvIsoStack');
    if (zRng && stackEl) {
      zRng.oninput = e => {
        zGap = +e.target.value;
        stackEl.style.setProperty('--kz', zGap + 'px');
        if (zVal) zVal.textContent = zGap + 'px';
      };
    }
    const pickLayer = idx => {
      activeLayer = idx;
      root.querySelectorAll('[data-lpick]').forEach((b, k) => b.setAttribute('aria-selected', k === idx));
      root.querySelectorAll('[data-lbtn]').forEach(el => el.classList.toggle('kmv-active', +el.dataset.lbtn === idx));
    };
    root.querySelectorAll('[data-lpick]').forEach(b => b.onclick = () => pickLayer(+b.dataset.lpick));
    root.querySelectorAll('[data-lbtn]').forEach(el => el.onclick = () => pickLayer(+el.dataset.lbtn));

    // Interactive Mini-Reader inside Gallery Screen 3
    root.querySelectorAll('[data-mrt]').forEach(b => b.onclick = () => {
      miniRt = b.dataset.mrt;
      const rd = root.querySelector('#kmvMiniReader');
      if (rd) rd.dataset.rt = miniRt;
      root.querySelectorAll('[data-mrt]').forEach(x => x.setAttribute('aria-pressed', x === b));
    });

    // Interactive Mini Page-Fan inside Gallery Screen 4
    const mr = root.querySelector('#kmvMiniRange');
    if (mr) mr.oninput = e => {
      miniPages = +e.target.value;
      const fh = root.querySelector('#kmvMiniFan');
      if (fh) fh.innerHTML = fanSvg(miniPages, mode === 'dark');
    };

    // 3-Phone Split Morph slider
    const sp = root.querySelector('#kmvSplit'), mp = root.querySelector('#kmvMorph');
    if (sp && mp) sp.oninput = e => mp.style.setProperty('--kv-split', e.target.value + '%');

    // Click Book-Spine to Copy Hex
    root.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
      const hex = b.dataset.copy;
      try { navigator.clipboard?.writeText(hex); } catch (e) {}
      toast(root, 'COPIED ' + hex + ' ✓');
    });
  }

  window.openUxExhibit = i => {
    prev(i);
    if (window.UXD[i].id !== 'keymode') return;
    const q = s => r.querySelector(s);
    r.onscroll = null;
    q('.x')?.remove();
    q('.sec-dots')?.remove();
    q('.ux-bar')?.remove();
    q('.top').insertAdjacentHTML('afterend', '<div class="kmv-root" data-art="dark"></div>');
    renderKeymode('dark', false);
    r.scrollTop = 0;
  };
})();

(()=>{
  const r = document.getElementById('ux');
  const prev = window.openUxExhibit;

  const DATA = {
    recepd: {
      metrics: [
        ['1-Screen Cook', 'Ingredients beside photo · zero scroll loss'],
        ['Live Scaling', 'Instant ratio math via servings stepper'],
        ['Dark Ground', 'Food carries color · apricot marks actions'],
        ['Solo Build', 'Brand mark, UX flow & live front-end']
      ],
      tabs: {
        tradeoffs: [
          ['Speed vs SEO', 'No 1,200-Word Intros', 'Surfaces ingredients, time & servings immediately above the fold.', 'Faster wet-hand scan'],
          ['Muscle Memory', 'Fixed Control Slots', 'Servings, bookmark & timer stay anchored on every recipe card.', 'Zero mid-cook hunting'],
          ['Visual Tone', 'Cookbook Over Table', 'High-contrast serif + rounded food frames feel warm, not clinical.', 'Higher brand recall']
        ],
        audit: [
          ['Ergonomics', '≥48px Kitchen Targets', 'Upsize stepper buttons & add Screen Wake Lock during active cooking.', 'WCAG · High'],
          ['Contrast', 'Apricot on Cream', 'Use #9a5316 dark amber (5.4:1) on cream cards; light apricot on dark only.', 'AA+ Verified'],
          ['Edge Case', 'Culinary Fractions', 'Round odd guest counts to ⅓ cup / ½ tsp instead of raw decimals.', 'v2 Polish']
        ],
        next: [
          ['Field Test', '5 In-Kitchen Sessions', 'Time real home cooks scaling a 2-person dish for 7 guests.', 'KPI: Task Time'],
          ['Cook Mode', 'Hands-Free Stepper', 'Tap-to-highlight active step with screen wake-lock enabled.', 'KPI: Completion'],
          ['Collections', 'Meal Tag Filters', 'Group saved bookmarks into Weeknight, Guests & Under-30m.', 'KPI: Return Rate']
        ]
      }
    },
    iwallet: {
      metrics: [
        ['200ms Glance', 'Balance dominates top hierarchy on login'],
        ['Semantic Color', 'Green/Amber/Red strictly for money state'],
        ['Risk-Sorted', 'Transfer top · Account Close gated bottom'],
        ['Safe Closure', 'User + PIN required for irreversible exit']
      ],
      tabs: {
        tradeoffs: [
          ['1-Pane vs Menus', 'Unified Workspace', 'Movements sit beside Transfer & Loan—cutting 5 screens down to 1.', 'Faster daily checks'],
          ['Fintech Trust', 'Humanist Serif Voice', 'Warm serif + deep navy signals calm stability over cold templates.', 'Higher perceived trust'],
          ['Zero Jargon', 'Signed Ledger Verbs', 'Explicit “Deposit / Transfer” labels + signs prevent statement errors.', 'Fewer support tickets']
        ],
        audit: [
          ['Safety Net', 'Pre-Transfer Review', 'Add a concise confirmation step + 5-sec undo before funds settle.', 'High · Safety'],
          ['Color Vision', 'Non-Color Indicators', 'Pair green/red pills with explicit + / − prefixes & arrow icons.', 'WCAG AA+'],
          ['Privacy', '1-Tap Balance Blur', 'Quick mask toggle for checking balances in public spaces.', 'v2 Polish']
        ],
        next: [
          ['Validation', '6 Freelancer Tests', 'Test irregular-income cash-flow & loan comprehension tasks.', 'KPI: Error Rate'],
          ['Live Guard', 'Remaining Balance Hint', 'Preview post-transfer total inline before tapping Send.', 'KPI: Confidence'],
          ['Mobile Flow', 'Thumb Action Sheet', 'Convert desktop action column into quick mobile bottom sheets.', 'KPI: Mobile Finish']
        ]
      }
    },
    axis: {
      metrics: [
        ['3-Question Desk', 'Progress, deadlines & next task in 1 view'],
        ['Zero Switch', '25-min timer lives beside active checklist'],
        ['Dark Anchor', 'Only Today’s Tasks uses charcoal for focus'],
        ['12-Col Bento', 'Modular cards scale cleanly across screens']
      ],
      tabs: {
        tradeoffs: [
          ['Curated vs Blank', 'Opinionated 6-Card Grid', 'Removes blank-dashboard setup fatigue with a calm default rhythm.', 'Day-1 clarity'],
          ['Calm Accents', 'Canary Over Alert Red', 'Warm yellow marks progress without triggering notification anxiety.', 'Long-session focus'],
          ['Live Feedback', 'Task-to-Bar Coupling', 'Checking off tasks updates daily completion smoothly in real time.', 'Natural momentum']
        ],
        audit: [
          ['Contrast Fix', 'White on Pale Yellow', 'Switch white numerals on #ffe99a to #1f1f1f dark ink (≥10.8:1 AAA).', 'Immediate Fix'],
          ['Mobile Stack', 'Execution First', 'Promote Focus Timer & Today’s Tasks to top of narrow mobile screens.', 'High · Mobile'],
          ['Real Payloads', 'Long Project Titles', 'Verify multi-line truncation & overdue badges with real team copy.', 'v2 QA']
        ],
        next: [
          ['Audio Cue', 'Gentle Timer Chime', 'Auto-log completed 25m focus blocks directly onto checked tasks.', 'KPI: Sessions/Day'],
          ['Shortcuts', 'Keyboard Desk Flow', 'Space to pause timer; J/K/X to navigate & tick off tasks.', 'KPI: Velocity'],
          ['Weekly View', 'Friday Progress Card', 'Summarize completed focus hours into a calm 3-card weekly digest.', 'KPI: Retention']
        ]
      }
    },
    modiy: {
      metrics: [
        ['Zero-Query', 'Browse mood, instrument & spine first'],
        ['Shelf Accordion', 'Active genre opens while neighbors stay visible'],
        ['1-Click IA', 'All 5 zones stay 1 hop from top nav'],
        ['Side-B Audit', 'WCAG ratios & copy defects logged openly']
      ],
      tabs: {
        tradeoffs: [
          ['Tone vs Speed', 'Tactile Vinyl Metaphor', 'Spinning LP & shelf spines evoke musical craft without hiding nav.', 'Clear orientation'],
          ['Sensory Entry', 'Instrument Tiles', 'Filtering by piano/drums/strings helps listeners without a song name.', 'Solves cold start'],
          ['Senior QA', 'Honest Side-B Critique', 'Explicitly documents contrast & copy fixes instead of hiding flaws.', 'Production rigor']
        ],
        audit: [
          ['Contrast Fix', 'Electric Blue on Black', 'Keep #2614c9 for surfaces; promote #8d81ff (6.1:1) for dark text.', 'Immediate Fix'],
          ['Type Role', 'Display Font Overuse', 'Restrict Poiret One to H1/H2; set paragraphs in clean geometric sans.', 'High · Legibility'],
          ['Responsive', 'Vertical Mobile Shelf', 'Convert horizontal genre spines into a thumb accordion below 768px.', 'High · Mobile']
        ],
        next: [
          ['Audio Peek', '15s Spine Snippets', 'Play subtle ambient previews on genre-spine selection.', 'KPI: Time-to-Play'],
          ['Editorial', 'Real Genre Copy', 'Replace placeholder labels & typos with curated micro-copy.', 'KPI: Browse Depth'],
          ['Mix Pins', 'Saved Mood Combos', 'Let repeat listeners pin favorite mood-instrument pairs to nav.', 'KPI: Return Rate']
        ]
      }
    },
    maply: {
      metrics: [
        ['Map Index', 'Geography anchors every workout memory'],
        ['<15s Capture', '5-step pin-to-save flow cuts logging drag'],
        ['Zero-Auth', 'Local browser storage lets athletes start now'],
        ['Live Leaflet', 'Real working geolocation build embedded above']
      ],
      tabs: {
        tradeoffs: [
          ['Map vs Modal', 'Docked Side Panel', 'Keeps the exact street pin visible while entering distance & pace.', 'Zero disorientation'],
          ['Minimal Form', 'Sport-Adaptive Field', 'Running ↔ Cycling swaps Cadence for Elevation automatically.', 'Fewer input errors'],
          ['Wayfinding', 'Magenta on Dark Plum', 'High-chroma markers stay readable over dense urban street tiles.', 'Instant scanning']
        ],
        audit: [
          ['No Location', 'Denied Geo Permission', 'Show an inline city-search fallback instead of an empty map state.', 'High · Edge Case'],
          ['Inline Errors', 'Remove Browser Alerts', 'Replace pop-up alerts with calm inline validation hints inside form.', 'High · UX'],
          ['Mobile Sheet', '3-Detent Bottom Drawer', 'Replace desktop side rail with peek/form/log bottom sheet on phones.', 'High · Mobile']
        ],
        next: [
          ['Route Lines', 'Multi-Point Paths', 'Extend single-pin workouts to full route sketching & GPX import.', 'KPI: Logs/Week'],
          ['Summary Bar', 'Monthly Distance Stats', 'Collapsible pace & distance ribbon filtered by Run vs Ride.', 'KPI: Retention'],
          ['Offline Map', 'Tile Cache Queue', 'Save entries smoothly on patchy outdoor cellular connections.', 'KPI: Save Rate']
        ]
      }
    },
    games: {
      metrics: [
        ['<5s Rules', 'Board geometry teaches play with zero manuals'],
        ['1-Frame Loop', 'Every move updates turn, score & status live'],
        ['4 Palettes', 'Bespoke color worlds make each game distinct'],
        ['Live Console', 'All 4 working builds playable in one shell']
      ],
      tabs: {
        tradeoffs: [
          ['Fun vs Clarity', 'Single-Screen Boards', 'Stripping chrome keeps turn ownership & win conditions unmistakable.', 'Zero misclicks'],
          ['Fitts’s Law', 'Adjacent Controls', 'Sudoku numpad, erase & check sit right beside the 9×9 grid.', 'Faster solve pace'],
          ['UI Transfer', 'State-Machine Rigor', 'Win locks, resets & turn handoffs mirror enterprise SaaS states.', 'Bulletproof logic']
        ],
        audit: [
          ['Keyboard', 'Arrow + Number Entry', 'Full keyboard playability for Sudoku & Tic-Tac-Toe grids.', 'High · A11y'],
          ['Screen Reader', 'ARIA Live Turn Feed', 'Announce score shifts, dice rolls & win states via aria-live.', 'High · WCAG'],
          ['Touch Play', 'Portrait Mobile Grids', 'Reflow desktop frames into fluid ≥44px touch cells on phones.', 'Medium · Mobile']
        ],
        next: [
          ['Micro-Audio', 'Optional Tactile SFX', 'Synthesized dice rolls & win chimes with a persistent mute switch.', 'KPI: Replay Rate'],
          ['Smart Nudge', 'Soft Conflict Glow', 'Highlight Sudoku row/col clashes gently without hard-blocking.', 'KPI: Completion'],
          ['High Scores', 'Arcade Leaderboard', 'Persist best streaks across all 4 cartridges in console memory.', 'KPI: Session Time']
        ]
      }
    }
  };

  window.openUxExhibit = i => {
    prev(i);
    const id = window.UXD[i]?.id;
    const spec = DATA[id];
    if (!spec) return;
    const container = r.querySelector('.rc, .iw, .mo, .ax, .mp, .gr');
    if (!container || container.querySelector('.uxp-wrap')) return;

    const sec = document.createElement('section');
    sec.className = 'uxp-wrap';
    sec.innerHTML = `
      <div class="uxp-head">
        <div>
          <p class="uxp-kicker">Senior Product Dossier</p>
          <h2 class="uxp-title">Architecture &amp; Audit</h2>
        </div>
        <div class="uxp-tabbar" role="tablist">
          <button class="uxp-tab" role="tab" data-uxp="tradeoffs" aria-selected="true"><span>Trade-offs</span></button>
          <button class="uxp-tab" role="tab" data-uxp="audit" aria-selected="false"><span>Audit</span></button>
          <button class="uxp-tab" role="tab" data-uxp="next" aria-selected="false"><span>Next</span></button>
        </div>
      </div>
      <div class="uxp-metrics">
        ${spec.metrics.map(m => `<div class="uxp-metric"><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}
      </div>
      <div class="uxp-panel" id="uxpPanel"></div>
    `;
    container.appendChild(sec);

    const renderTab = key => {
      sec.querySelector('#uxpPanel').innerHTML = spec.tabs[key].map(it => `
        <article class="uxp-item">
          <small>${it[0]}</small>
          <h3>${it[1]}</h3>
          <p>${it[2]}</p>
          <div class="uxp-badge">${it[3]}</div>
        </article>
      `).join('');
      sec.querySelectorAll('.uxp-tab').forEach(b => b.setAttribute('aria-selected', b.dataset.uxp === key));
    };
    sec.querySelectorAll('.uxp-tab').forEach(b => b.onclick = () => renderTab(b.dataset.uxp));
    renderTab('tradeoffs');

    const dotsNav = r.querySelector('.sec-dots');
    if (dotsNav) {
      const idx = dotsNav.querySelectorAll('button').length;
      const btn = document.createElement('button');
      btn.dataset.s = String(idx);
      btn.setAttribute('aria-label', 'Senior Audit');
      btn.innerHTML = '<span>Senior Audit</span><i></i>';
      btn.onclick = ev => { ev.stopPropagation(); sec.scrollIntoView({ behavior: 'smooth' }); };
      dotsNav.appendChild(btn);
    }
  };
})();

(function(){
  if (window.parent === window) return;
  window.addEventListener("keydown", function(e){
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      window.parent.postMessage({ type: "studio:toggle-concierge" }, "*");
    }
  });
  window.addEventListener("message", function(e){
    if (!e.data || typeof e.data !== "object") return;
    if (e.data.type === "studio:open-ux" && typeof window.openUxExhibit === "function") {
      window.openUxExhibit(Number(e.data.index) || 0);
    }
    if (e.data.type === "studio:set-paused" && typeof window.__syncStudioPower === "function") {
      window.__syncStudioPower();
    }
  });
})();
}
