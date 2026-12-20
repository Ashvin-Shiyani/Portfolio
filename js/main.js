// Ashvin Shiyani portfolio. Edit your content in the MY CONTENT block below.
{
// ===== MY CONTENT: edit everything here =====
const ME={
 name:'ashvin',
 fullName:'Ashvin Shiyani',
 role:'software developer',
 headline:'I build backend systems that <em>hold up</em> under load.',
 subline:'Computer Science at Acadia University and Technical Systems Analyst co-op at RBC. I like the parts most people skip: rate limits, pipelines and production.',
 aboutHeading:'Learning in class, shipping at work.',
 about:'I\'m a third-year Computer Science Co-op student at Acadia University, graduating in 2028. Right now I\'m a Technical Systems Analyst co-op at RBC on the automation and ops engineering team, where I work with OpenShift deployments, CI/CD pipelines and production changes. Before that I was a Research Assistant at Acadia, writing Python scripts to collect and structure research data. Outside of work I build backend projects to understand how real systems hold up.',
 email:'ashvinshiyani10@icloud.com',
 github:'https://github.com/Ashvin-Shiyani',
 linkedin:'https://www.linkedin.com/in/ashvin-shiyani-06a877229/',
 resume:'Ashvin_Shiyani_Resume.pdf'
};
const SKILLS=['Java','Spring Boot','Node.js','Redis','PostgreSQL','Python','Docker','OpenShift','CI/CD · GitHub Actions'];
const STEPS=[
 {title:'Understand',line:'Read the problem and the code until I can explain it to someone else.',icon:'talk'},
 {title:'Design',line:'Sketch the data flow, pick tech that fits, and note where it can fail.',icon:'sketch'},
 {title:'Build',line:'Small pieces, tests in CI on every pull request, refactor as I learn.',icon:'build'},
 {title:'Ship',line:'Containerize it, deploy it, then watch how it behaves in production.',icon:'launch'}
];
const EXP_HEADING="Where I've been working.";
const EXP=[
 {role:'Technical Systems Analyst (Co‑op)',org:'RBC · FIAT Automation & Ops Engineering',when:'Sep 2026 – Present',line:'Build and maintain automation with Ansible and Python, and work on infrastructure-as-code and reliability tooling across Azure and OpenShift.'},
 {role:'Community Relations Representative',org:"Acadia Students' Union",when:'Jan 2026 – Apr 2026',line:'Elected by peers to represent students in council meetings and work with Town of Wolfville officials on decisions that affect students.'},
 {role:'Campus Tour Ambassador',org:'Acadia University',when:'Sep 2025 – Sep 2026',line:'Led tours for prospective students and families from 10+ countries each semester.'},
 {role:'Research Assistant',org:'Acadia University',when:'Oct 2024 – Oct 2025',line:'Wrote Python scripts to automate data collection and processing, and structured datasets from 160+ sources, with Git for shared research code.'},
 {role:'Shift Supervisor',org:'Tim Hortons',when:'Part-time',line:'Run shifts and coordinate the team during busy service.'}
];
// Margin notes: small handwritten notes with arrows (desktop only).
const NOTES=[
 {text:'where I am right now',el:()=>document.querySelector('#tl .ev h3'),gate:()=>document.querySelector('#tl .ev-b'),pos:(r,w,h)=>({x:r.right+40,y:r.top-h-4})},
 {text:'use this at RBC',el:()=>[...document.querySelectorAll('#skills li')].find(l=>l.textContent==='OpenShift'),gate:()=>document.getElementById('skills'),pos:(r,w,h)=>({x:r.right+26,y:r.top-h-28})},
 {text:'click a tab or drag the shelf',el:()=>document.getElementById('tabs'),gate:()=>document.getElementById('shelfwrap'),pos:(r,w,h)=>({x:r.left-w-60,y:r.top-h-16})},
 {text:'grab a copy',el:()=>[...document.querySelectorAll('#clinks a')].pop(),gate:()=>document.getElementById('clinks'),pos:(r,w,h)=>({x:r.right+36,y:r.bottom+12})}
];
const PROCESS_HEADING='Understand, design, build, ship.';
const WORK_HEADING="Things I've built.";
const CONTACT_HEADING="Let's build something that holds up.";
// Projects shelf. demo:true = placeholder image: drop a screenshot in assets/work/, set image and demo:false.
const CATS=['Backend','Full-stack','Data','Game'];
const WORK=[
 {id:'rate',name:'Distributed Rate Limiter',cat:'Backend',color:'#1b2a4a',fg:'#f6f2e9',stack:['Node.js','Redis','Lua','PostgreSQL','React','JWT'],status:'Live',
  line:'Three rate limiting algorithms behind one atomic Redis Lua script.',
  desc:'A rate limiting microservice that decides, per user and per tier, whether a request gets through. It implements fixed window, sliding window and token bucket algorithms, and runs each check as a single atomic Lua script in Redis so concurrent requests can\'t race past the limit. Users and API keys live in PostgreSQL behind JWT auth, and a React dashboard shows the limits working. Deployed on Render with Redis Cloud.',
  code:'https://github.com/Ashvin-Shiyani/rate-limiter-project',live:'https://rate-limiter-client.onrender.com',image:'assets/work/rate.jpg',demo:false},
 {id:'openaml',name:'OpenAML',cat:'Backend',color:'#34508f',fg:'#f6f2e9',stack:['Java 21','Spring Boot','PostgreSQL','GitHub Actions'],status:'In progress',
  line:'Anti-money-laundering transaction monitoring engine.',
  desc:'An open-source AML transaction monitoring engine. Transactions come in through a Spring Boot API, get validated and stored in PostgreSQL, and are checked against monitoring rules. I\'m rebuilding it module by module so I understand every part, with a GitHub Actions pipeline that builds and tests every pull request.',
  code:'https://github.com/Ashvin-Shiyani/OpenAML',image:'assets/work/demo-openaml.svg',demo:true},
 {id:'gateway',name:'API Gateway',cat:'Backend',color:'#ff5a36',fg:'#16161a',stack:['Node.js','Express','Config-driven'],status:'Complete',
  line:'Config-driven gateway that routes and rate-limits three services.',
  desc:'A generic API gateway driven by a config file. It sits in front of three Node.js services (users, orders and products), routes each request to the right one and applies rate limiting at the edge. Built to understand how production gateways like AWS API Gateway work.',
  code:'https://github.com/Ashvin-Shiyani/api-gateway',image:'assets/work/demo-gateway.svg',demo:true},
 {id:'bi',name:'BI Platform',cat:'Full-stack',color:'#7d9a7e',fg:'#16161a',stack:['React','Express','FastAPI','PostgreSQL','Docker'],status:'Docker Hub',
  line:'KPIs, anomaly detection and forecasting, in four Docker containers.',
  desc:'A business intelligence platform with a React and Vite dashboard, an Express API and a Python FastAPI analytics engine on PostgreSQL. It tracks KPIs, flags anomalies and forecasts sales. The whole stack runs as four Docker containers published on Docker Hub.',
  code:'https://github.com/Ashvin-Shiyani/BI-Business-Intelligence--platform',image:'assets/work/demo-bi.svg',demo:true},
 {id:'chat',name:'Real-time Chat',cat:'Full-stack',color:'#2b2b2e',fg:'#f6f2e9',stack:['Node.js','Socket.io','SQLite'],status:'Complete',
  line:'Multi-user chat where messages arrive instantly over WebSockets.',
  desc:'A multi-user chat app where messages arrive the moment they are sent. Node.js and Socket.io handle the real-time WebSocket connections, and SQLite stores message history.',
  code:'https://github.com/Ashvin-Shiyani/realtime-chat',image:'assets/work/chat.jpg',demo:false},
 {id:'finance',name:'Finance Dashboard',cat:'Data',color:'#e9c25a',fg:'#16161a',stack:['Python','pandas','SQLite','matplotlib'],status:'Complete',
  line:'Desktop app that turns bank CSV exports into spending charts.',
  desc:'A desktop app built with Python and CustomTkinter. It imports bank CSV exports, stores them in SQLite, and charts spending by category and month with pandas and matplotlib.',
  code:'https://github.com/Ashvin-Shiyani/Finance-Dashboard',image:'assets/work/finance.jpg',demo:false},
 {id:'alien',name:'Alien Invasion',cat:'Game',color:'#3e6e6b',fg:'#f6f2e9',stack:['Python','Pygame','OOP'],status:'Complete',
  line:'Wave-based 2D shooter built with Python and Pygame.',
  desc:'A 2D shooter built with Python and Pygame. Fleets of aliens move across and down the screen while the player\'s ship fires to clear each wave, with score, high score and level tracking. It\'s built around object-oriented design, with separate classes for the ship, aliens, bullets, settings and scoreboard, and sprite groups handling collisions.',
  code:'https://github.com/Ashvin-Shiyani/alien-invasion-game',image:'assets/work/alien.jpg',demo:false}
];
// ============================================

const INKS=['#1b2560','#2343c4','#ff5a36','#1f6f54'];
let inkIdx=0;try{inkIdx=(parseInt(localStorage.getItem('ink-idx'),10)||0)%INKS.length}catch(e){}
let INK=INKS[inkIdx];
const NS='http://www.w3.org/2000/svg';
const $=id=>document.getElementById(id);
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse=matchMedia('(pointer: coarse)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
root.classList.add('js');if(reduce)root.classList.add('static');
function setInk(c){INK=c;root.style.setProperty('--ink',c);document.querySelectorAll('.bink').forEach(e=>e.setAttribute('fill',c))}
setInk(INK);

// ---- render content ----
$('hi').textContent='hi,';
$('headline').innerHTML=ME.headline;
$('subline').textContent=ME.subline;
if(coarse)$('hint').textContent='scroll down. the pen keeps writing ✎';
const MSGS=[{text:'Hey, got questions?',to:'talk'},{text:'Wanna see my projects?',to:'work'},{text:'Contact me here',to:'talk'}];
const IDLE_MS=20000,FADE_MS=5000;
$('h-about').textContent=ME.aboutHeading;
$('about-text').textContent=ME.about;
$('skills').innerHTML=SKILLS.map(s=>`<li>${esc(s)}</li>`).join('');
$('h-exp').textContent=EXP_HEADING;
$('tl').innerHTML=EXP.map(e=>`<li class="ev"><span class="dot" aria-hidden="true"></span><div class="ev-b fade"><p class="when lbl">${esc(e.when)}</p><h3>${esc(e.role)}</h3><p class="org">${esc(e.org)}</p><p class="line">${esc(e.line)}</p></div></li>`).join('');
$('h-process').textContent=PROCESS_HEADING;
$('steps').innerHTML=STEPS.map((s,i)=>`<div class="step"><div class="num">${i+1}</div><div><h3 class="hand">${esc(s.title)}</h3><p class="fade">${esc(s.line)}</p></div><div class="ibox" aria-hidden="true"></div></div>`).join('');
$('h-work').textContent=WORK_HEADING;

$('h-contact').textContent=CONTACT_HEADING;
const first=ME.name[0].toUpperCase()+ME.name.slice(1);
$('say').href='mailto:'+ME.email+'?subject='+encodeURIComponent('Hi '+first);
$('say').textContent='say hi to '+ME.name+' ↗';
$('clinks').innerHTML=`<a href="${esc(ME.github)}" target="_blank" rel="noopener">github</a><a href="${esc(ME.linkedin)}" target="_blank" rel="noopener">linkedin</a><a href="${esc(ME.resume)}" target="_blank" rel="noopener">résumé</a>`;
$('mail-txt').textContent=ME.email;
$('foot-l').textContent='© '+new Date().getFullYear()+' '+ME.fullName+' · written by hand, in code';

// ---- split written text into chars ----
function split(el){
 const words=el.textContent.trim().split(/\s+/);
 el.setAttribute('aria-label',el.textContent.trim());
 el.innerHTML=words.map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<span class="c">${esc(c)}</span>`).join('')}</span>`).join(' ');
}
const written=[$('hi'),$('h-about'),$('h-exp'),$('h-process'),$('h-work'),$('h-contact'),...document.querySelectorAll('.step h3')];
written.forEach(split);

const doc=el=>{const r=el.getBoundingClientRect();return {l:r.left+scrollX,t:r.top+scrollY,r:r.right+scrollX,b:r.bottom+scrollY,w:r.width,h:r.height,cx:r.left+scrollX+r.width/2,cy:r.top+scrollY+r.height/2}};
function linesOf(el){
 const chars=[...el.querySelectorAll('.c')].map(e=>({el:e,...doc(e),on:null}));
 const lines=[];
 for(const c of chars){
  let ln=lines.find(l=>Math.abs(l.top-c.t)<c.h*.5);
  if(!ln){ln={top:c.t,chars:[]};lines.push(ln)}
  ln.chars.push(c);
 }
 for(const ln of lines){
  ln.chars.sort((a,b)=>a.l-b.l);
  ln.left=ln.chars[0].l;ln.right=ln.chars[ln.chars.length-1].r;
  ln.h=Math.max(...ln.chars.map(c=>c.h));
 }
 return lines;
}
const midAt=(ln,x)=>{const cs=ln.chars;if(x<=cs[0].cx)return cs[0].cy;for(let i=1;i<cs.length;i++)if(x<=cs[i].cx){const a=cs[i-1],b=cs[i],t=(x-a.cx)/Math.max(1,b.cx-a.cx);return a.cy+(b.cy-a.cy)*t}return cs[cs.length-1].cy};

// ---- piece factories ----
const layer=$('ink');
function writePiece(ln,headEl){
 const len=Math.max(20,ln.right-ln.left),r=.13*ln.h;
 return {type:'write',len,dy:0,head:headEl,
  at(p){const d=p*len,th=d/(1.15*r),x=ln.left+d;return {x:x-.45*r*Math.sin(th),y:midAt(ln,x)+r*Math.cos(th)-.3*r}},
  apply(p){if(this.head&&p>0&&!(this.last>0))this.head.style.color=INK;const d=p*len;for(const c of ln.chars){const on=d>=c.cx-ln.left;if(on!==c.on){c.on=on;c.el.classList.toggle('on',on)}}}};
}
function movePiece(a,b){
 const len=Math.hypot(b.x-a.x,b.y-a.y),arc=Math.min(28,len*.25);
 return {type:'move',len,dy:b.y-a.y,at(p){const e=ease(p);return {x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e-Math.sin(Math.PI*p)*arc}},apply(){}};
}
function inkPiece(d,w){
 const path=document.createElementNS(NS,'path');path.setAttribute('d',d);if(w)path.style.strokeWidth=w;layer.appendChild(path);
 const len=Math.max(1,path.getTotalLength());path.style.strokeDasharray=len+' '+(len+4);path.style.strokeDashoffset=len;
 const a=path.getPointAtLength(0),b=path.getPointAtLength(len);
 return {type:'ink',len,dy:b.y-a.y,path,
  at(p){const q=path.getPointAtLength(len*p);return {x:q.x,y:q.y}},
  apply(p){if(p>0&&!(this.last>0))path.style.stroke=INK;path.style.strokeDashoffset=len*(1-p);path.style.opacity=p>0?1:0}};
}
const f1=n=>Math.round(n*10)/10;
function curve(pts,closed){
 if(pts.length<2)return '';
 let d=`M${f1(pts[0].x)} ${f1(pts[0].y)}`;
 for(let i=0;i<pts.length-1;i++){
  const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  d+=` C${f1(p1.x+(p2.x-p0.x)/6)} ${f1(p1.y+(p2.y-p0.y)/6)} ${f1(p2.x-(p3.x-p1.x)/6)} ${f1(p2.y-(p3.y-p1.y)/6)} ${f1(p2.x)} ${f1(p2.y)}`;
 }
 return d;
}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function threadD(A,B){
 const W=root.clientWidth,dy=B.y-A.y,pts=[A];
 if(dy>160)pts.push({x:A.x+(B.x-A.x)*.06,y:A.y+Math.min(80,dy*.2)});
 const n=Math.max(2,Math.round(Math.abs(dy)/250));
 const loopAt=Math.abs(dy)>520?Math.floor(n/2):-1;
 for(let i=1;i<n;i++){
  const t=i/n,sway=(i%2?1:-1)*(30+rnd()*40);
  const p={x:clamp(A.x+(B.x-A.x)*t+sway,20,W-20),y:A.y+dy*t};p.x=clamp(p.x,40,W-40);
  if(i===loopAt){const r=18;for(let k=0;k<=6;k++){const a=Math.PI/2+k*Math.PI/3;pts.push({x:p.x+Math.cos(a)*r*(sway>0?-1:1),y:p.y-r+Math.sin(a)*r})}}
  else pts.push(p);
 }
 pts.push({x:clamp(B.x-56,12,W),y:B.y-22});pts.push(B);
 return curve(pts);
}
function loopD(cx,cy,rx,ry,turns=1.12){
 const pts=[],N=Math.round(36*turns),a0=-Math.PI*.62;
 for(let k=0;k<=N;k++){const a=a0+k/N*turns*Math.PI*2,w=1+.04*Math.sin(k*1.7+rnd()*2)+k/N*.06;pts.push({x:cx+Math.cos(a)*rx*w,y:cy+Math.sin(a)*ry*w})}
 return curve(pts);
}
function tf(d,s,tx,ty){
 const tk=d.match(/[MLQCAZ]|-?\d*\.?\d+/g),out=[];let i=0,cmd;
 while(i<tk.length){
  if(/[A-Z]/.test(tk[i])){cmd=tk[i++];out.push(cmd);if(cmd==='Z')continue}
  const n={M:2,L:2,Q:4,C:6,A:7}[cmd],a=tk.slice(i,i+n).map(Number);i+=n;
  if(cmd==='A')out.push(a[0]*s,a[1]*s,a[2],a[3],a[4],f1(a[5]*s+tx),f1(a[6]*s+ty));
  else for(let k=0;k<n;k+=2)out.push(f1(a[k]*s+tx),f1(a[k+1]*s+ty));
 }
 return out.join(' ');
}
const ICONS={
 talk:["M20 18 L50 18","M20 27 L40 27","M8 10 Q8 4 14 4 L56 4 Q62 4 62 10 L62 34 Q62 40 56 40 L28 40 L16 52 L18 40 L14 40 Q8 40 8 34 Z"],
 sketch:["M10 50 L14 36 L46 4 L58 16 L26 48 Z","M40 10 L52 22","M34 57 C44 50 54 60 66 52"],
 build:["M10 8 L60 8 L60 42 L10 42 Z","M3 50 L67 50","M26 18 L18 25 L26 32","M44 18 L52 25 L44 32","M38 16 L32 34"],
 launch:["M35 4 C48 14 50 30 44 42 L26 42 C20 30 22 14 35 4 Z","M40 22 A5 5 0 1 1 30 22 A5 5 0 1 1 40 22","M26 34 L16 44 L26 44","M44 34 L54 44 L44 44","M30 48 L28 56","M35 48 L35 58","M40 48 L42 56"]
};

// ---- hero handwriting ----
const NAME={"one":{"w":666,"h":190,"strokes":[[30.0,93.6,36.1,90.6,45.2,81.5,54.2,69.4,66.4,48.2,75.5,30.0,75.5,93.6,72.4,84.5,66.4,75.5,60.3,69.4,51.2,63.3,45.2,63.3,42.1,66.4,42.1,72.4,45.2,78.5,51.2,84.5,60.3,90.6,69.4,93.6,84.5,93.6],[90.6,78.5,96.7,69.4,99.7,63.3,99.7,69.4,105.8,78.5,108.8,84.5,108.8,90.6,102.7,93.6],[90.6,90.6,96.7,93.6,108.8,93.6,114.8,90.6,117.9,87.6,123.9,78.5,130.0,69.4,139.1,54.2,142.1,48.2,145.2,39.1,145.2,33.0,142.1,30.0,136.1,33.0,133.0,39.1,130.0,51.2,127.0,69.4,123.9,93.6,127.0,84.5,130.0,78.5,136.1,69.4,142.1,66.4,148.2,66.4,151.2,69.4,151.2,75.5,148.2,84.5,148.2,90.6,151.2,93.6,154.2,93.6,160.3,90.6,163.3,87.6,169.4,78.5,175.5,66.4,172.4,81.5,172.4,90.6,175.5,93.6,178.5,93.6,187.6,90.6,193.6,84.5,196.7,75.5,196.7,66.4,199.7,78.5,202.7,81.5,208.8,81.5,214.8,78.5],[223.9,51.2,223.9,54.2,227.0,54.2,227.0,51.2,223.9,51.2],[214.8,78.5,220.9,66.4,214.8,84.5,214.8,90.6,217.9,93.6,220.9,93.6,227.0,90.6,230.0,87.6,236.1,78.5,242.1,69.4,248.2,66.4,251.2,69.4,251.2,72.4,248.2,84.5,245.2,93.6],[248.2,84.5,251.2,78.5,257.3,69.4,263.3,66.4,269.4,66.4,272.4,69.4,272.4,75.5,269.4,84.5,269.4,90.6,272.4,93.6,275.5,93.6,281.5,90.6,284.5,87.6,290.6,78.5],[339.1,93.6,345.2,90.6,351.2,84.5,360.3,72.4,366.4,63.3,372.4,51.2,375.5,42.1,375.5,33.0,372.4,30.0,369.4,30.0,366.4,33.0,363.3,39.1,363.3,45.2,366.4,51.2,372.4,57.3,381.5,63.3,387.6,69.4,390.6,75.5,390.6,81.5,387.6,87.6,384.5,90.6,375.5,93.6,363.3,93.6,354.2,90.6,348.2,84.5,345.2,78.5,345.2,72.4],[399.7,78.5,405.8,69.4,414.8,54.2,417.9,48.2,420.9,39.1,420.9,33.0,417.9,30.0,411.8,33.0,408.8,39.1,405.8,51.2,402.7,69.4,399.7,93.6,402.7,84.5,405.8,78.5,411.8,69.4,417.9,66.4,423.9,66.4,427.0,69.4,427.0,75.5,423.9,84.5,423.9,90.6,427.0,93.6,430.0,93.6,436.1,90.6,439.1,87.6,445.2,78.5],[454.2,51.2,454.2,54.2,457.3,54.2,457.3,51.2,454.2,51.2],[445.2,78.5,451.2,66.4,445.2,84.5,445.2,90.6,448.2,93.6,451.2,93.6,457.3,90.6,460.3,87.6,466.4,78.5,472.4,66.4,466.4,84.5,466.4,90.6,469.4,93.6,475.5,93.6,481.5,90.6,487.6,84.5,493.6,75.5],[496.7,66.4,478.5,120.9,475.5,127.0,469.4,130.0,466.4,127.0,466.4,120.9,469.4,111.8,478.5,102.7,487.6,96.7,493.6,93.6,502.7,87.6,511.8,78.5],[539.1,75.5,536.1,69.4,530.0,66.4,523.9,66.4,517.9,69.4,514.8,72.4,511.8,78.5,511.8,84.5,514.8,90.6,520.9,93.6,527.0,93.6,533.0,90.6,536.1,84.5,542.1,66.4,539.1,81.5,539.1,90.6,542.1,93.6,545.2,93.6,551.2,90.6,554.2,87.6,560.3,78.5,566.4,69.4,572.4,66.4,575.5,69.4,575.5,72.4,572.4,84.5,569.4,93.6],[572.4,84.5,575.5,78.5,581.5,69.4,587.6,66.4,593.6,66.4,596.7,69.4,596.7,75.5,593.6,84.5,593.6,90.6,596.7,93.6,599.7,93.6,605.8,90.6,608.8,87.6,614.8,78.5],[623.9,51.2,623.9,54.2,627.0,54.2,627.0,51.2,623.9,51.2],[614.8,78.5,620.9,66.4,614.8,84.5,614.8,90.6,617.9,93.6,620.9,93.6,627.0,90.6,630.0,87.6,636.1,78.5]],"swoosh":[626.1,86.5,596.1,108.5,413.0,120.5,199.8,118.5,36,110.5]},"two":{"w":417,"h":260,"strokes":[[30.0,93.6,36.1,90.6,45.2,81.5,54.2,69.4,66.4,48.2,75.5,30.0,75.5,93.6,72.4,84.5,66.4,75.5,60.3,69.4,51.2,63.3,45.2,63.3,42.1,66.4,42.1,72.4,45.2,78.5,51.2,84.5,60.3,90.6,69.4,93.6,84.5,93.6],[90.6,78.5,96.7,69.4,99.7,63.3,99.7,69.4,105.8,78.5,108.8,84.5,108.8,90.6,102.7,93.6],[90.6,90.6,96.7,93.6,108.8,93.6,114.8,90.6,117.9,87.6,123.9,78.5,130.0,69.4,139.1,54.2,142.1,48.2,145.2,39.1,145.2,33.0,142.1,30.0,136.1,33.0,133.0,39.1,130.0,51.2,127.0,69.4,123.9,93.6,127.0,84.5,130.0,78.5,136.1,69.4,142.1,66.4,148.2,66.4,151.2,69.4,151.2,75.5,148.2,84.5,148.2,90.6,151.2,93.6,154.2,93.6,160.3,90.6,163.3,87.6,169.4,78.5,175.5,66.4,172.4,81.5,172.4,90.6,175.5,93.6,178.5,93.6,187.6,90.6,193.6,84.5,196.7,75.5,196.7,66.4,199.7,78.5,202.7,81.5,208.8,81.5,214.8,78.5],[223.9,51.2,223.9,54.2,227.0,54.2,227.0,51.2,223.9,51.2],[214.8,78.5,220.9,66.4,214.8,84.5,214.8,90.6,217.9,93.6,220.9,93.6,227.0,90.6,230.0,87.6,236.1,78.5,242.1,69.4,248.2,66.4,251.2,69.4,251.2,72.4,248.2,84.5,245.2,93.6],[248.2,84.5,251.2,78.5,257.3,69.4,263.3,66.4,269.4,66.4,272.4,69.4,272.4,75.5,269.4,84.5,269.4,90.6,272.4,93.6,275.5,93.6,281.5,90.6,284.5,87.6,290.6,78.5],[90.0,163.3,96.1,160.2,102.1,154.2,111.2,142.1,117.3,133.0,123.3,120.8,126.4,111.8,126.4,102.7,123.3,99.6,120.3,99.6,117.3,102.7,114.2,108.7,114.2,114.8,117.3,120.8,123.3,126.9,132.4,133.0,138.5,139.0,141.5,145.1,141.5,151.2,138.5,157.2,135.5,160.2,126.4,163.3,114.2,163.3,105.2,160.2,99.1,154.2,96.1,148.1,96.1,142.1],[150.6,148.1,156.7,139.0,165.8,123.9,168.8,117.8,171.8,108.7,171.8,102.7,168.8,99.6,162.7,102.7,159.7,108.7,156.7,120.8,153.6,139.0,150.6,163.3,153.6,154.2,156.7,148.1,162.7,139.0,168.8,136.0,174.8,136.0,177.9,139.0,177.9,145.1,174.8,154.2,174.8,160.2,177.9,163.3,180.9,163.3,187.0,160.2,190.0,157.2,196.1,148.1],[205.2,120.8,205.2,123.9,208.2,123.9,208.2,120.8,205.2,120.8],[196.1,148.1,202.1,136.0,196.1,154.2,196.1,160.2,199.1,163.3,202.1,163.3,208.2,160.2,211.2,157.2,217.3,148.1,223.3,136.0,217.3,154.2,217.3,160.2,220.3,163.3,226.4,163.3,232.4,160.2,238.5,154.2,244.5,145.1],[247.6,136.0,229.4,190.5,226.4,196.6,220.3,199.6,217.3,196.6,217.3,190.5,220.3,181.5,229.4,172.4,238.5,166.3,244.5,163.3,253.6,157.2,262.7,148.1],[290.0,145.1,287.0,139.0,280.9,136.0,274.8,136.0,268.8,139.0,265.8,142.1,262.7,148.1,262.7,154.2,265.8,160.2,271.8,163.3,277.9,163.3,283.9,160.2,287.0,154.2,293.0,136.0,290.0,151.2,290.0,160.2,293.0,163.3,296.1,163.3,302.1,160.2,305.2,157.2,311.2,148.1,317.3,139.0,323.3,136.0,326.4,139.0,326.4,142.1,323.3,154.2,320.3,163.3],[323.3,154.2,326.4,148.1,332.4,139.0,338.5,136.0,344.5,136.0,347.6,139.0,347.6,145.1,344.5,154.2,344.5,160.2,347.6,163.3,350.6,163.3,356.7,160.2,359.7,157.2,365.8,148.1],[374.8,120.8,374.8,123.9,377.9,123.9,377.9,120.8,374.8,120.8],[365.8,148.1,371.8,136.0,365.8,154.2,365.8,160.2,368.8,163.3,371.8,163.3,377.9,160.2,380.9,157.2,387.0,148.1]],"swoosh":[377.0,156.1,347.0,178.1,258.5,190.1,125.1,188.1,36,180.1]}};
let STROKES=[],LAY=null;
function sampleCR(P){
 const out=[P[0]];
 for(let i=0;i<P.length-1;i++){
  const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2,steps=Math.max(2,Math.ceil(Math.hypot(p2.x-p1.x,p2.y-p1.y)*1.3));
  for(let s=1;s<=steps;s++){const t=s/steps,t2=t*t,t3=t2*t;
   out.push({x:.5*((2*p1.x)+(-p0.x+p2.x)*t+(2*p0.x-5*p1.x+4*p2.x-p3.x)*t2+(-p0.x+3*p1.x-3*p2.x+p3.x)*t3),
             y:.5*((2*p1.y)+(-p0.y+p2.y)*t+(2*p0.y-5*p1.y+4*p2.y-p3.y)*t2+(-p0.y+3*p1.y-3*p2.y+p3.y)*t3)})}
 }
 return out;
}
const toPts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push({x:a[i],y:a[i+1]});return o};
function makeStrokes(lay){
 const list=lay.strokes.map(r=>({nib:9,blobs:r.length>8,raw:r}));list.push({nib:3.2,blobs:true,raw:lay.swoosh});
 for(const s of list){
  s.pts=sampleCR(toPts(s.raw));s.cost=[0];
  for(let i=1;i<s.pts.length;i++){
   const a=s.pts[i-1],b=s.pts[i],c=s.pts[i-2];let turn=0;
   if(c){const a1=Math.atan2(a.y-c.y,a.x-c.x),a2=Math.atan2(b.y-a.y,b.x-a.x);turn=Math.abs(Math.atan2(Math.sin(a2-a1),Math.cos(a2-a1)))}
   s.cost.push(s.cost[i-1]+Math.hypot(b.x-a.x,b.y-a.y)*(1+turn*9));
  }
  s.drawn=0;s.color=INK;
 }
 return list;
}
const word=$('word'),wctx=word.getContext('2d');let wscale=1,wbox;
function sizeWord(){
 const lay=root.clientWidth<700?NAME.two:NAME.one;
 if(lay!==LAY){const full=LAY&&introDone;LAY=lay;STROKES=makeStrokes(lay);word.style.aspectRatio=lay.w+'/'+lay.h;if(full)STROKES.forEach(s=>s.drawn=s.pts.length-1)}
 const dpr=Math.min(2,devicePixelRatio||1),r=word.getBoundingClientRect();
 word.width=Math.round(r.width*dpr);word.height=Math.round(r.height*dpr);
 wscale=r.width/LAY.w;wctx.setTransform(dpr*wscale,0,0,dpr*wscale,0,0);
 wbox=doc(word);
 for(const s of STROKES){const n=s.drawn;s.drawn=0;if(n>0)drawStroke(s,n,true)}
}
const wpt=p=>({x:wbox.l+p.x*wscale,y:wbox.t+p.y*wscale});
function nibSeg(ctx,a,b,h){ctx.moveTo(a.x+h.x,a.y+h.y);ctx.lineTo(b.x+h.x,b.y+h.y);ctx.lineTo(b.x-h.x,b.y-h.y);ctx.lineTo(a.x-h.x,a.y-h.y);ctx.closePath()}
function drawStroke(s,to,redraw){
 to=Math.min(to,s.pts.length-1);if(to<=s.drawn)return;
 const h={x:s.nib/2*Math.cos(-Math.PI/4),y:s.nib/2*Math.sin(-Math.PI/4)};
 if(!redraw&&s.drawn===0)s.color=INK;
 wctx.fillStyle=wctx.strokeStyle=s.color;wctx.beginPath();
 for(let i=s.drawn;i<to;i++)nibSeg(wctx,s.pts[i],s.pts[i+1],h);
 wctx.fill();
 wctx.lineWidth=1.6;wctx.lineCap='round';wctx.beginPath();wctx.moveTo(s.pts[s.drawn].x,s.pts[s.drawn].y);
 for(let i=s.drawn+1;i<=to;i++)wctx.lineTo(s.pts[i].x,s.pts[i].y);wctx.stroke();
 if(s.blobs){wctx.beginPath();if(s.drawn===0)wctx.arc(s.pts[0].x,s.pts[0].y,.32*s.nib,0,7);
  if(to===s.pts.length-1){wctx.moveTo(s.pts[to].x,s.pts[to].y);wctx.arc(s.pts[to].x,s.pts[to].y,.22*s.nib,0,7)}wctx.fill()}
 s.drawn=to;
}
function strokeAt(s,f){const tot=s.cost[s.cost.length-1],c=f*tot;let lo=0,hi=s.cost.length-1;while(lo<hi){const m=(lo+hi)>>1;if(s.cost[m]<c)lo=m+1;else hi=m}return lo}
const heroRest=()=>{const s=STROKES[STROKES.length-1];return wpt(s.pts[s.pts.length-1])};

// ---- pen ----
const pen=$('pen'),penbody=$('penbody');
let PL=240,PW=PL*44/300;
const P={x:0,y:0,lift:1,tilt:0,ready:false};
function sizePen(){const w=root.clientWidth;PL=w<620?100:w<1024?130:160;PW=PL*44/300;penbody.style.width=PW+'px';penbody.style.height=PL+'px'}
function renderPen(tx,ty,lift){
 if(!P.ready){P.x=tx;P.y=ty;P.ready=true}
 const ox=P.x,oy=P.y;P.x+=(tx-P.x)*.55;P.y+=(ty-P.y)*.55;
 P.lift+=(lift-P.lift)*.2;
 P.tilt+=(clamp((P.x-ox)*.6,-9,9)-P.tilt)*.2;
 const L=P.lift;
 pen.style.transform=`translate(${P.x-PW/2}px,${P.y-PL}px)`;
 pen.style.filter=`drop-shadow(${1+7*L}px ${2+11*L}px ${2+5*L}px rgba(30,22,10,${.28-.14*L}))`;
 penbody.style.transform=`translateY(${-8*L}px) rotate(${32+P.tilt}deg)`;
 penSound(Math.hypot(P.x-ox,P.y-oy),lift<.35&&L<.4);
}

// ---- scroll pieces ----
let pieces=[],V=0,lastEnd=0,seal=$('seal');
function build(){
 layer.innerHTML='';layer.style.height='0px';seed=7;
 const docH=Math.max(document.body.scrollHeight,root.scrollHeight);
 layer.setAttribute('height',docH);layer.style.height=docH+'px';
 const list=[];let cur=heroRest();
 const add=p=>{list.push(p);cur=p.at(1);return p};
 const go=to=>{if(Math.hypot(to.x-cur.x,to.y-cur.y)>3)add(movePiece(cur,to))};
 const thread=to=>add(inkPiece(threadD(cur,to)));
 const trig=(p,at,els)=>{(p.trig=p.trig||[]).push({at,els:[].concat(els).filter(Boolean)})};
 const writeEl=(el,viaThread)=>{
  const lines=linesOf(el),ps=[];
  lines.forEach((ln,i)=>{const wp=writePiece(ln,i===0?el:null);const s=wp.at(0);if(i===0&&viaThread)thread(s);else go(s);ps.push(add(wp))});
  return ps;
 };
 // About
 let ps=writeEl($('h-about'),true);trig(ps[0],0,$('k-about'));trig(ps[0],.35,[$('about-text'),$('skills')]);
 // Experience: heading, then the pen draws the timeline, circling each role
 ps=writeEl($('h-exp'),true);trig(ps[0],0,$('k-exp'));
 {
  let prev=null;
  document.querySelectorAll('#tl .ev').forEach((ev,i)=>{
   const d=doc(ev.querySelector('.dot')),cx=d.cx,cy=d.cy,R=14;
   if(prev){const k=(cy-prev.y)*.35,seg=inkPiece(`M${f1(prev.x)} ${f1(prev.y+R+2)} C${f1(prev.x+4)} ${f1(prev.y+R+k)} ${f1(cx-4)} ${f1(cy-R-k)} ${f1(cx)} ${f1(cy-R-2)}`);go(seg.at(0));add(seg)}
   const lp=inkPiece(loopD(cx,cy,R,R));if(i===0)thread(lp.at(0));else go(lp.at(0));add(lp);
   trig(lp,.4,ev.querySelector('.ev-b'));prev={x:cx,y:cy};
  });
 }
 // Process
 ps=writeEl($('h-process'),true);trig(ps[0],0,$('k-process'));
 document.querySelectorAll('.step').forEach((st,i)=>{
  const n=doc(st.querySelector('.num')),r=Math.max(n.w,n.h*.8)/2+14;
  const lp=inkPiece(loopD(n.cx,n.cy+2,r,r*1.02));
  thread(lp.at(0));add(lp);
  const h=st.querySelector('h3');const wps=writeEl(h,false);trig(wps[wps.length-1],.5,st.querySelector('p'));
  const b=doc(st.querySelector('.ibox'));
  for(const d of ICONS[STEPS[i].icon]){const ip=inkPiece(tf(d,2,b.l,b.t));go(ip.at(0));add(ip)}
 });
 // Work
 ps=writeEl($('h-work'),true);trig(ps[0],0,$('k-work'));
 const last=ps[ps.length-1],hb=doc($('h-work'));
 const lastLn=linesOf($('h-work')).pop(),uy=hb.b+6;
 const ul=inkPiece(`M${f1(lastLn.left-4)} ${f1(uy)} C${f1(lastLn.left+(lastLn.right-lastLn.left)*.3)} ${f1(uy-7)} ${f1(lastLn.left+(lastLn.right-lastLn.left)*.7)} ${f1(uy+6)} ${f1(lastLn.right+12)} ${f1(uy-3)}`);
 go(ul.at(0));add(ul);trig(ul,.5,$('shelfwrap'));
 {
  const sh=doc($('shelf')),x=sh.cx+SH.d/2+SH.H*.08,y=sh.cy-SH.H*.56;
  const tk=inkPiece(`M${f1(x-12)} ${f1(y)} Q${f1(x-7)} ${f1(y+5)} ${f1(x-3)} ${f1(y+11)} Q${f1(x+5)} ${f1(y-5)} ${f1(x+17)} ${f1(y-14)}`,3);
  go(tk.at(0));add(tk);
  const ex=root.clientWidth-Math.max(30,root.clientWidth*.04);go({x:ex,y:y-20});go({x:ex,y:doc($('caplinks')).b+40});
 }
 // Contact
 ps=writeEl($('h-contact'),true);trig(ps[0],0,$('k-contact'));trig(ps[ps.length-1],.6,[$('say'),$('clinks'),$('mail-txt')]);
 const cl=linesOf($('h-contact')).pop(),btn=doc($('say')),W=root.clientWidth;
 const S={x:Math.min(cl.right+16,W-30),y:midAt(cl,cl.right)},E={x:Math.min(btn.r+18,W-14),y:btn.cy};
 const c1={x:Math.min(S.x+70,W-12),y:S.y+40},c2={x:Math.min(E.x+80,W-12),y:E.y-50};
 const arrow=inkPiece(`M${f1(S.x)} ${f1(S.y)} C${f1(c1.x)} ${f1(c1.y)} ${f1(c2.x)} ${f1(c2.y)} ${f1(E.x)} ${f1(E.y)}`);
 go(arrow.at(0));add(arrow);
 const ang=Math.atan2(E.y-c2.y,E.x-c2.x),hl=12,hp=a=>({x:E.x+Math.cos(ang+a)*hl,y:E.y+Math.sin(ang+a)*hl});
 const h1=hp(2.6),h2=hp(-2.6);
 const head=inkPiece(`M${f1(h1.x)} ${f1(h1.y)} L${f1(E.x)} ${f1(E.y)} L${f1(h2.x)} ${f1(h2.y)}`);go(head.at(0));add(head);
 const ring=inkPiece(loopD(btn.cx,btn.cy,btn.w/2+16,btn.h/2+14,1.1));go(ring.at(0));add(ring);
 const hx=Math.max(btn.l-46,26),hy=btn.cy-8;
 const heart=inkPiece(`M${hx} ${hy+18} C${hx-26} ${hy+2} ${hx-14} ${hy-16} ${hx} ${hy-4} C${hx+14} ${hy-16} ${hx+26} ${hy+2} ${hx} ${hy+18}`);
 go(heart.at(0));add(heart);trig(heart,.999,seal);
 const cs=doc($('contact'));seal.style.left=(hx-cs.l-110)+'px';seal.style.top=(hy-cs.t-20)+'px';
 if(hx-110<0){seal.style.left=(btn.cx-cs.l-38)+'px';seal.style.top=(btn.b-cs.t+70)+'px'}
 // virtual line: budgets scaled by k so the pen never lags more than a quarter screen
 for(const p of list){
  const dy=Math.max(0,p.dy);p.sy=p.at(0).y;
  p.down=(p.type==='ink'&&dy>p.len*.5)||(p.type==='move'&&dy>120);
  p.bud=p.type==='move'?Math.min(12,p.len*.06)+(dy>120?dy*.9:0):p.type==='write'?p.len*.17:(p.down?dy*.9+10:p.len*.08+dy*.6);
 }
 const cap=innerHeight*.25;
 const lay=k=>{let end=-Infinity,lag=0;for(const p of list){p.vs=Math.max(end,p.sy-60);lag=Math.max(lag,p.vs-p.sy);p.ve=p.vs+Math.max(1,p.down?p.bud:p.bud*k);end=p.ve}return [end,lag]};
 let lo=.15,hi=1;if(lay(1)[1]>cap){for(let i=0;i<14;i++){const m=(lo+hi)/2;if(lay(m)[1]>cap)hi=m;else lo=m}}else lo=1;
 lastEnd=lay(lo)[0];
 for(const p of list){p.prog=-1;p.last=-1}
 pieces=list;
}
function targetV(){
 if(!pieces.length)return 0;
 if(scrollY<2)return pieces[0].vs-1;
 const maxS=Math.max(1,root.scrollHeight-innerHeight),tail=lastEnd-(maxS-20-scrollY)*2.5;
 return Math.max(scrollY+innerHeight*.62,tail);
}
function updatePieces(){
 for(const p of pieces){
  const g=clamp((V-p.vs)/(p.ve-p.vs),0,1);
  if(g!==p.prog){p.apply(g);if(p.trig)for(const t of p.trig){const on=g>=t.at&&g>0;t.els.forEach(e=>e.classList.toggle('shown',on))}p.last=g;p.prog=g}
 }
}
function scrollPen(){
 let act=null,done=null;
 for(const p of pieces){if(p.prog>0&&p.prog<1){act=p;break}if(p.prog>=1)done=p}
 if(act){const q=act.at(act.prog);return {x:q.x,y:q.y,lift:act.type==='move'?1:0}}
 const q=done?done.at(1):heroRest();return {x:q.x,y:q.y,lift:1};
}

// ---- intro ----
let introDone=false,introT0=0,hiPieces=[],introSegs=[];
function makeIntro(){
 const hiLns=linesOf($('hi'));hiPieces=hiLns.map(ln=>writePiece(ln,null));
 const S=STROKES;
 const seg=(dur,fn)=>introSegs.push({dur,fn});
 const mv=(a,b,dur)=>{const m=movePiece(a,b);seg(dur,f=>({...m.at(f),lift:1}))};
 const hs=hiPieces[0].at(0);
 mv({x:root.clientWidth+120,y:hs.y-90},hs,.7);
 hiPieces.forEach((h,i)=>{if(i)mv(hiPieces[i-1].at(1),h.at(0),.25);seg(1.1/hiPieces.length,f=>{h.apply(f);return {...h.at(f),lift:0}})});
 const strokeSeg=(s,dur)=>seg(dur,f=>{const k=strokeAt(s,f);drawStroke(s,k);return {...wpt(s.pts[k]),lift:0}});
 const tot=S.reduce((t,s)=>t+s.cost[s.cost.length-1],0);
 let prev=hiPieces[hiPieces.length-1].at(1);
 S.forEach((s,i)=>{const st=wpt(s.pts[0]);mv(prev,st,i===0?.45:i===S.length-1?.25:.12);strokeSeg(s,i===S.length-1?.8:Math.max(.08,3.4*s.cost[s.cost.length-1]/tot));prev=wpt(s.pts[s.pts.length-1])});
}
function introStep(now){
 let t=(now-introT0)/1000;
 for(const s of introSegs){if(t<s.dur)return s.fn(t/s.dur);s.fn(1);t-=s.dur}
 finishIntro();return null;
}
function finishIntro(){
 if(introDone)return;introDone=true;
 hiPieces.forEach(h=>h.apply(1));$('hi').querySelectorAll('.c').forEach(c=>c.classList.add('on'));
 STROKES.forEach(s=>drawStroke(s,s.pts.length-1));
 const later=[$('nav'),...document.querySelectorAll('.later')];
 later.forEach((e,i)=>setTimeout(()=>e.classList.add('in'),reduce?0:i*140));
}

// ---- scribbles: draw anywhere, ink evaporates after 5 seconds ----
const scv=$('scribble'),sctx=scv.getContext('2d');
let inks=[],drawing=null,drawPen=null,scDirty=false,scDpr=1;
function sizeScribble(){scDpr=Math.min(2,devicePixelRatio||1);scv.width=Math.round(innerWidth*scDpr);scv.height=Math.round(innerHeight*scDpr)}
const NIBV=n=>({x:n/2*Math.cos(-Math.PI/4),y:n/2*Math.sin(-Math.PI/4)});
function drawInkStroke(it,n){
 const pts=it.pts,m=Math.min(n,pts.length);if(!m)return;
 sctx.fillStyle=sctx.strokeStyle=it.color;
 if(m<2){sctx.beginPath();sctx.arc(pts[0].x,pts[0].y,it.nib*.35,0,7);sctx.fill();return}
 const h=NIBV(it.nib);sctx.beginPath();for(let i=1;i<m;i++)nibSeg(sctx,pts[i-1],pts[i],h);sctx.fill();
 sctx.lineWidth=1.4;sctx.lineCap='round';sctx.lineJoin='round';sctx.beginPath();sctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<m;i++)sctx.lineTo(pts[i].x,pts[i].y);sctx.stroke();
}
function drawInkText(it){
 const w=it.off.width/scDpr*it.reveal;if(w<=0)return;
 sctx.drawImage(it.off,0,0,it.off.width*it.reveal,it.off.height,it.x-10,it.y-it.fs*1.15,w,it.off.height/scDpr);
}
// turn an ink item into specks that drift up and fade, like wet ink lifting off the page
function evaporate(it,now){
 if(it.ds)return;it.ds=now;it.last=now;it.parts=[];if(reduce)return;
 const P=it.parts,add=(x,y,d)=>P.push({x,y,d,vx:8+(Math.random()-.5)*40,vy:-(22+Math.random()*60),ph:Math.random()*6.3,life:.9+Math.random()*.8,r:.8+Math.random()*1.6,age:0});
 if(it.type==='text'){
  const o=it.off,c=o.getContext('2d'),data=c.getImageData(0,0,o.width,o.height).data;
  let st=Math.max(2,Math.round(2*scDpr));const cols=Math.ceil(o.width*it.reveal);
  while((cols/st)*(o.height/st)>9000)st++;
  for(let y=0;y<o.height;y+=st)for(let x=0;x<cols;x+=st)if(data[(y*o.width+x)*4+3]>120)add(it.x-10+x/scDpr,it.y-it.fs*1.15+y/scDpr,x/o.width*.35);
 }else{
  const pts=it.pts,m=Math.min(it.drawn,pts.length);
  for(let i=0;i<m;i++){if(i%2)continue;const j=(Math.random()-.5)*it.nib;add(pts[i].x+j*.6,pts[i].y-j*.6,i/m*.35)}
 }
}
function renderInks(now){
 if(!inks.length){if(scDirty){sctx.setTransform(1,0,0,1,0,0);sctx.clearRect(0,0,scv.width,scv.height);scDirty=false}return}
 scDirty=true;sctx.setTransform(1,0,0,1,0,0);sctx.clearRect(0,0,scv.width,scv.height);
 sctx.setTransform(scDpr,0,0,scDpr,-scrollX*scDpr,-scrollY*scDpr);
 for(const it of inks){
  if(it.dissolveAt&&!it.ds&&now>=it.dissolveAt)evaporate(it,now);
  let a=1,oy=0;
  if(it.ds){const t=(now-it.ds)/1000;a=Math.max(0,1-t/.55);oy=-t*16}
  if(a>0){sctx.save();sctx.globalAlpha=a;sctx.translate(0,oy);if(it.type==='text')drawInkText(it);else drawInkStroke(it,it.drawn);sctx.restore()}
  if(it.parts){
   const dt=Math.min(.05,(now-it.last)/1000);it.last=now;let alive=0;sctx.fillStyle=it.color;
   for(const q of it.parts){
    if(q.d>0){q.d-=dt;alive++;sctx.globalAlpha=1;sctx.fillRect(q.x-q.r/2,q.y-q.r/2,q.r,q.r);continue}
    q.age+=dt;if(q.age>=q.life)continue;alive++;
    q.vy-=18*dt;q.x+=(q.vx+Math.sin(q.age*6+q.ph)*14)*dt;q.y+=q.vy*dt;
    const k=1-q.age/q.life;sctx.globalAlpha=k*k;const r=q.r*(.5+.5*k);
    sctx.beginPath();sctx.arc(q.x,q.y,r,0,7);sctx.fill();
   }
   sctx.globalAlpha=1;it.alive=alive;
  }
 }
 inks=inks.filter(it=>!(it.ds&&(reduce||(now-it.ds>600&&it.alive===0))));
}
const canDraw=e=>!reduce&&introDone&&!SH.open&&(e.pointerType==='mouse'||e.pointerType==='pen')&&e.button===0&&!e.target.closest('a,button,input,textarea,select,label,.shelf,.detail,.tabs,.mail-txt');
addEventListener('pointerdown',e=>{
 if(!canDraw(e))return;e.preventDefault();
 drawing={type:'stroke',pts:[{x:e.pageX,y:e.pageY}],nib:7,color:INK,drawn:Infinity};inks.push(drawing);
 drawPen={x:e.pageX,y:e.pageY,lift:0};root.classList.add('drawing');
});
addEventListener('pointermove',e=>{
 if(!drawing)return;const l=drawing.pts[drawing.pts.length-1];
 if(Math.hypot(e.pageX-l.x,e.pageY-l.y)>1.5)drawing.pts.push({x:e.pageX,y:e.pageY});
 drawPen={x:e.pageX,y:e.pageY,lift:0};
});
const endDraw=()=>{if(drawing){drawing.dissolveAt=performance.now()+FADE_MS;drawing=null;drawPen=null;root.classList.remove('drawing')}};
addEventListener('pointerup',endDraw);addEventListener('pointercancel',endDraw);

// ---- idle nudge: after 20s without activity the pen writes a message ----
let lastAct=performance.now(),idle=null,idleN=0;
function activity(){lastAct=performance.now();if(idle){idle.items.forEach(it=>evaporate(it,lastAct));idle=null}}
['pointermove','pointerdown','keydown','wheel','touchstart','scroll'].forEach(ev=>addEventListener(ev,activity,{passive:true}));
function visibleRect(el){if(!el)return null;const r=el.getBoundingClientRect();return r.width>0&&getComputedStyle(el).display!=='none'?r:null}
function startIdle(now){
 const m=MSGS[idleN++%MSGS.length],W=innerWidth,H=innerHeight,fs=W<620?28:36;
 const target=m.to==='work'?visibleRect(document.querySelector('.links a[href="#work"]')):visibleRect(document.querySelector('.nav .btn'));
 const off=document.createElement('canvas'),oc=off.getContext('2d'),font=`600 ${fs}px Caveat, "Segoe Print", cursive`;
 oc.font=font;const tw=Math.ceil(oc.measureText(m.text).width);
 off.width=Math.ceil((tw+20)*scDpr);off.height=Math.ceil(fs*1.6*scDpr);
 oc.setTransform(scDpr,0,0,scDpr,0,0);oc.font=font;oc.fillStyle=INK;oc.fillText(m.text,10,fs*1.15);
 let left,base,arrow=null;
 if(target){
  const xe=Math.min(target.left-24,W-24);left=Math.max(20,xe-tw);base=target.bottom+(W<620?96:118);
  const A={x:left+tw+10,y:base-fs*.55},E={x:target.left+target.width*.35,y:target.bottom+10};
  const c1={x:A.x+60,y:A.y-10},c2={x:E.x+10,y:E.y+60};
  const pts=[];for(let i=0;i<=40;i++){const t=i/40,u=1-t;pts.push({x:u*u*u*A.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*E.x,y:u*u*u*A.y+3*u*u*t*c1.y+3*u*t*t*c2.y+t*t*t*E.y})}
  const ang=Math.atan2(E.y-pts[37].y,E.x-pts[37].x),hp=d=>({x:E.x+Math.cos(ang+d)*12,y:E.y+Math.sin(ang+d)*12});
  arrow={body:pts,head:[hp(2.5),E,hp(-2.5)]};
 }else{left=W/2-tw/2;base=H*.34}
 const sx=scrollX,sy=scrollY,pg=p=>({x:p.x+sx,y:p.y+sy});
 const text={type:'text',x:left+sx,y:base+sy,fs,tw,off,reveal:0,color:INK};
 const items=[text],steps=[],from={x:P.x,y:P.y},mid=text.y-fs*.32,r=fs*.16;
 const ts={x:text.x,y:mid+r*.7};
 steps.push({dur:.6,fn:f=>({...movePiece(from,ts).at(f),lift:1})});
 steps.push({dur:Math.max(.9,tw/230),fn:f=>{text.reveal=f;const d=f*tw,th=d/(1.15*r);return {x:text.x+d-.45*r*Math.sin(th),y:mid+r*Math.cos(th)-.3*r,lift:0}}});
 if(arrow){
  const body={type:'stroke',pts:arrow.body.map(pg),nib:3.5,color:INK,drawn:0},head={type:'stroke',pts:arrow.head.map(pg),nib:3.5,color:INK,drawn:0};
  items.push(body,head);
  const tEnd={x:text.x+tw,y:mid};
  steps.push({dur:.3,fn:f=>({...movePiece(tEnd,body.pts[0]).at(f),lift:1})});
  steps.push({dur:.6,fn:f=>{body.drawn=Math.max(1,Math.ceil(f*body.pts.length));const q=body.pts[Math.min(body.pts.length-1,body.drawn-1)];return {x:q.x,y:q.y,lift:0}}});
  steps.push({dur:.2,fn:f=>({...movePiece(body.pts[body.pts.length-1],head.pts[0]).at(f),lift:1})});
  steps.push({dur:.25,fn:f=>{head.drawn=Math.max(1,Math.ceil(f*3));const q=head.pts[Math.min(2,head.drawn-1)];return {x:q.x,y:q.y,lift:0}}});
  steps.push({dur:.5,fn:f=>({...movePiece(head.pts[1],{x:text.x+tw*.5,y:text.y+fs*.9}).at(f),lift:1})});
 }
 inks.push(...items);
 idle={t0:now,steps,items,rest:null};
}
function idleStep(now){
 let t=(now-idle.t0)/1000;
 for(const s of idle.steps){if(t<s.dur){const r=s.fn(t/s.dur);idle.rest={x:r.x,y:r.y,lift:1};return r}s.fn(1);t-=s.dur}
 return idle.rest;
}

// ---- ink bottle ----
let dip=null;
function startDip(){
 if(dip||reduce)return;if(!introDone)finishIntro();
 const m=doc($('mouth')),bottom={x:m.cx,y:m.cy+m.h*.3},above={x:m.cx+6,y:m.cy-46};
 dip={t0:performance.now(),from:{x:P.x,y:P.y},above,bottom,changed:false,dropped:false};
}
function dipStep(now){
 const d=dip,t=(now-d.t0)/1000;
 if(t<.55){const m=movePiece(d.from,d.above);return {...m.at(t/.55),lift:1}}
 if(t<.85){const f=ease((t-.55)/.3);return {x:d.above.x+(d.bottom.x-d.above.x)*f,y:d.above.y+(d.bottom.y-d.above.y)*f,lift:0}}
 if(!d.changed){d.changed=true;inkIdx=(inkIdx+1)%INKS.length;setInk(INKS[inkIdx]);try{localStorage.setItem('ink-idx',inkIdx)}catch(e){}
  const rp=$('ripple');rp.classList.remove('go');void rp.getBoundingClientRect();rp.classList.add('go')}
 if(t<1.15){const f=ease((t-.85)/.3);return {x:d.bottom.x+(d.above.x-d.bottom.x)*f,y:d.bottom.y+(d.above.y-d.bottom.y)*f,lift:.6}}
 if(!d.dropped){d.dropped=true;const dr=document.createElement('div');dr.className='drop';dr.style.background=INK;dr.style.left=(P.x-3)+'px';dr.style.top=(P.y+2)+'px';document.body.appendChild(dr);setTimeout(()=>dr.remove(),800)}
 if(t<1.75){const back=scrollPen(),m=movePiece(d.above,back);return {...m.at((t-1.15)/.6),lift:1}}
 dip=null;return null;
}
$('bottle').addEventListener('click',startDip);

// ---- project shelf ----
const SH={H:0,ws:0,d:0,gap:0,s:0,T:0,drag:false,act:-1,tiltX:0,tiltY:0,mx:-1,my:-1,open:false};
const stage=$('stage'),shelfEl=$('shelf'),N=WORK.length,COP=4,TOT=N*COP;
SH.s=SH.T=N*2;
const tapes=[];
for(let v=0;v<TOT;v++){
 const w=WORK[v%N],el=document.createElement('div');
 el.className='tape';el.style.setProperty('--c',w.color);el.style.setProperty('--fg',w.fg);
 el.innerHTML=`<div class="sp"><span class="no">${String(v%N+1).padStart(2,'0')}</span><span class="tt">${esc(w.name)}</span><span class="as">AS</span></div>`+
  `<div class="cv"><div class="band"><span>Ashvin Shiyani</span><span>${String(v%N+1).padStart(2,'0')}</span></div>${w.demo?'<span class="demo">DEMO</span>':''}<h3>${esc(w.name)}</h3><img src="${esc(w.image)}" alt="" loading="lazy" draggable="false"><div class="stk">${w.stack.slice(0,4).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="ft"><span>${esc(w.cat)} · ${esc(w.status)}</span><b>AS</b></div></div>`;
 const t={v,i:v%N,el,sp:el.firstChild,cv:el.lastChild,lift:0,hov:false};
 el.addEventListener('pointerenter',()=>t.hov=true);el.addEventListener('pointerleave',()=>t.hov=false);
 el.addEventListener('click',e=>{if(SH.moved){SH.moved=false;return}const r=rel(v);if(Math.abs(r)<.5)openDetail();else SH.T=Math.round(SH.T+r)});
 stage.appendChild(el);tapes.push(t);
}
const tabs=$('tabs');
tabs.insertAdjacentHTML('beforeend',['All',...CATS].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join(''));
const tabBtns=[...tabs.querySelectorAll('button')];
tabBtns.forEach(b=>b.addEventListener('click',()=>{const c=b.dataset.c,i=c==='All'?0:WORK.findIndex(w=>w.cat===c);goTo(i)}));
function goTo(i){const cur=Math.round(SH.T);let d=((i-cur)%N+N)%N;if(d>N/2)d-=N;SH.T=cur+d}
function measureShelf(){
 const probe=document.createElement('div');probe.style.cssText='position:absolute;visibility:hidden;height:var(--H)';$('shelfwrap').appendChild(probe);
 SH.H=probe.getBoundingClientRect().height;probe.remove();
 SH.ws=SH.H*142/840;SH.d=SH.H*474/900;SH.gap=SH.H*.03;
 for(const [k,v] of [['--Hpx',SH.H],['--ws',SH.ws],['--d',SH.d]]){stage.style.setProperty(k,v+'px');shelfEl.style.setProperty(k,v+'px')}
}
const rel=v=>((v-SH.s)%TOT+TOT*1.5)%TOT-TOT/2;
const Bf=r=>Math.abs(r)<1?(r+Math.sin(Math.PI*r)/Math.PI)/2:Math.sign(r)*.5;
const sm=x=>x*x*(3-2*x);
function setCaption(i,dir){
 const w=WORK[i],vals=[w.name,w.cat+' · '+w.stack.join(' / '),w.line];
 $('cap').querySelectorAll('.m').forEach((m,k)=>{
  const old=[...m.children];
  if(reduce||SH.act<0){m.innerHTML='';const sp=document.createElement('span');sp.textContent=vals[k];m.appendChild(sp);return}
  const sp=document.createElement('span');sp.textContent=vals[k];m.appendChild(sp);
  sp.animate([{transform:`translateY(${dir*105}%)`},{transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
  old.forEach(o=>{if(o.dataset.out)return;o.dataset.out=1;const a=o.animate([{transform:getComputedStyle(o).transform==='none'?'translateY(0)':getComputedStyle(o).transform},{transform:`translateY(${-dir*105}%)`}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});a.onfinish=()=>o.remove()});
 });
 const L=[w.live&&`<a class="btn dark" href="${esc(w.live)}" target="_blank" rel="noopener">Live app ↗</a>`,`<a class="btn ghost" href="${esc(w.code)}" target="_blank" rel="noopener">Code ↗</a>`,`<button class="btn ghost" type="button" id="more">Details</button>`].filter(Boolean).join('');
 $('caplinks').innerHTML=L;$('more').onclick=openDetail;
 const tb=tabBtns.find(b=>b.dataset.c===w.cat);tabBtns.forEach(b=>b.classList.toggle('on',b===tb));
 $('ind').style.width=tb.offsetWidth+'px';$('ind').style.transform=`translateX(${tb.offsetLeft}px)`;
 SH.act=i;
}
let shLast=0,shVisible=true;
function shelfFrame(now){
 requestAnimationFrame(shelfFrame);
 const dt=Math.min(.05,(now-(shLast||now))/1000);shLast=now;
 if(!shVisible&&SH.act>=0)return;
 const k=reduce?1e3:SH.drag?18:5.2;
 SH.s+=(SH.T-SH.s)*(1-Math.exp(-k*dt));if(Math.abs(SH.T-SH.s)<1e-4)SH.s=SH.T;
 if(Math.abs(SH.s)>TOT*3){const sh=Math.round(SH.s/TOT)*TOT;SH.s-=sh;SH.T-=sh}
 const W=shelfEl.clientWidth,r0=shelfEl.getBoundingClientRect(),cy=r0.top+r0.height/2,cx=r0.left+W/2;
 const settled=Math.abs(SH.T-SH.s)<.3;
 const onCover=!SH.open&&settled&&SH.mx>=0&&Math.abs(SH.mx-cx)<.55*SH.d&&Math.abs(SH.my-cy)<.55*SH.H;
 const tY=onCover?(SH.mx-cx)/(.55*SH.d)*9:SH.mx>=0?(SH.mx-cx)/W*5:0,tX=onCover?-(SH.my-cy)/(SH.H/2)*6:0,te=1-Math.exp(-7*dt);
 SH.tiltY+=(tY-SH.tiltY)*te;SH.tiltX+=(tX-SH.tiltX)*te;
 const H=SH.H,ws=SH.ws,d=SH.d,gap=SH.gap,le=reduce?1:1-Math.exp(-12*dt);
 for(const t of tapes){
  const r=rel(t.v),x=r*(ws+gap)+(d-ws+1.6*gap)*Bf(r);
  if(Math.abs(x)>W/2+1.5*d){if(!t.hid){t.el.style.visibility='hidden';t.hid=true}continue}
  if(t.hid){t.el.style.visibility='';t.hid=false}
  t.lift+=((t.hov&&Math.abs(r)>.5?1:0)-t.lift)*le;
  const o=sm(Math.max(0,1-Math.abs(r)));
  t.el.style.transform=`translate3d(${x}px,${-o*.025*H-t.lift*.045*H}px,${o*.2*H}px) rotateZ(${-4.5*o}deg) rotateX(${SH.tiltX*o}deg) rotateY(${-90*o+SH.tiltY*o}deg)`;
  t.el.style.zIndex=Math.round(100-Math.abs(r)*4);
  t.sp.style.setProperty('--shade',(o*.55).toFixed(3));t.cv.style.setProperty('--shade',((1-o)*.5).toFixed(3));
 }
 const a=((Math.round(SH.s)%N)+N)%N;if(a!==SH.act)setCaption(a,Math.sign(SH.T-SH.s)||1);
 $('play').style.transform=`scale(${SH.open?0:sm(Math.max(0,1-Math.abs(SH.T-SH.s)*3))})`;
 shelfEl.style.cursor=onCover?'pointer':'';
}
shelfEl.addEventListener('pointermove',e=>{SH.mx=e.clientX;SH.my=e.clientY;
 if(SH.down){const dx=e.clientX-SH.x0;if(!SH.drag&&Math.abs(dx)>5){SH.drag=true;shelfEl.classList.add('drag');shelfEl.setPointerCapture(e.pointerId)}if(SH.drag)SH.T=SH.T0-dx/(SH.ws+SH.gap)}});
shelfEl.addEventListener('pointerleave',()=>{SH.mx=-1});
shelfEl.addEventListener('pointerdown',e=>{if(e.target.closest('.play'))return;SH.down=true;SH.x0=e.clientX;SH.T0=SH.T;SH.moved=false});
const endShelfDrag=()=>{if(SH.drag){SH.T=Math.round(SH.T);SH.moved=true;setTimeout(()=>SH.moved=false,50)}SH.down=false;SH.drag=false;shelfEl.classList.remove('drag')};
shelfEl.addEventListener('pointerup',endShelfDrag);shelfEl.addEventListener('pointercancel',endShelfDrag);
let wheelT;
shelfEl.addEventListener('wheel',e=>{if(SH.open||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();SH.T+=e.deltaX/(SH.ws+SH.gap)*.5;clearTimeout(wheelT);wheelT=setTimeout(()=>SH.T=Math.round(SH.T),160)},{passive:false});
shelfEl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){SH.T=Math.round(SH.T)-1;e.preventDefault()}else if(e.key==='ArrowRight'){SH.T=Math.round(SH.T)+1;e.preventDefault()}else if(e.key==='Enter'){openDetail()}});
$('prev').addEventListener('click',()=>SH.T=Math.round(SH.T)-1);$('next').addEventListener('click',()=>SH.T=Math.round(SH.T)+1);
$('play').addEventListener('click',openDetail);
new IntersectionObserver(es=>{shVisible=es[0].isIntersecting},{rootMargin:'200px'}).observe(shelfEl);

// ---- detail sheet ----
const det=$('detail'),blobG=$('blobs');
const BLOBS=[[300,220,0],[700,400,120],[520,90,220],[160,500,300],[840,150,360],[540,560,420],[480,300,180]];
blobG.innerHTML=BLOBS.map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="0"/>`).join('');
const circles=[...blobG.children];
let detAnims=[],lastFocus=null;
function coverRect(){const t=tapes.find(t=>Math.abs(rel(t.v))<.5);return t?t.cv.getBoundingClientRect():{left:innerWidth/2-50,top:innerHeight/2-90,right:innerWidth/2+50,bottom:innerHeight/2+90}}
function insetFrom(r){return `inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px round 3px)`}
function openDetail(){
 if(SH.open)return;SH.T=Math.round(SH.T);SH.s=SH.T;const w=WORK[((Math.round(SH.s)%N)+N)%N];SH.open=true;lastFocus=document.activeElement;
 $('dk').textContent=w.cat+' · '+w.status;$('dt').textContent=w.name;$('dm').textContent=w.stack.join(' / ');$('dd').textContent=w.desc;
 $('dl').innerHTML=[w.live&&`<a class="btn dark" href="${esc(w.live)}" target="_blank" rel="noopener">Live app ↗</a>`,`<a class="btn ghost" href="${esc(w.code)}" target="_blank" rel="noopener">Source code ↗</a>`].filter(Boolean).join('');
 $('dimg').setAttribute('href',w.image);circles.forEach(c=>c.setAttribute('r',0));
 rlEl.hidden=w.id!=='rate';if(!rlEl.hidden){rlReset('token');if(!reduce)rlEl.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:700,delay:1000,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});if(!RL.raf)RL.raf=requestAnimationFrame(rlFrame)}
 const r=coverRect();det.scrollTop=0;det.classList.add('on');det.style.transformOrigin=`${(r.left+r.right)/2}px ${(r.top+r.bottom)/2}px`;
 root.style.overflow='hidden';
 const D=reduce?1:1;const ez='cubic-bezier(.76,0,.18,1)';
 detAnims.forEach(a=>a.cancel());detAnims=[];
 detAnims.push(det.animate([{clipPath:insetFrom(r),transform:'rotate(-4.5deg)'},{clipPath:'inset(0px 0px 0px 0px round 0px)',transform:'rotate(0deg)'}],{duration:reduce?1:1050,easing:ez,fill:'both'}));
 det.querySelectorAll('.dtext>.m>*').forEach((el,i)=>detAnims.push(el.animate([{transform:'translateY(110%)'},{transform:'translateY(0)'}],{duration:reduce?1:900,delay:reduce?0:620+i*75,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'})));
 const t0=performance.now()+(reduce?-5000:520);
 const ink=now=>{const t=now-t0;circles.forEach((c,i)=>{const p=clamp((t-BLOBS[i][2])/1250,0,1);c.setAttribute('r',(1-Math.pow(1-p,3))*820)});if(t<2400&&SH.open)requestAnimationFrame(ink)};
 requestAnimationFrame(ink);
 setTimeout(()=>$('dclose').focus({preventScroll:true}),reduce?0:700);
}
function closeDetail(){
 if(!SH.open)return;const r=coverRect();
 const a=det.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)',transform:'rotate(0deg)'},{clipPath:insetFrom(r),transform:'rotate(-4.5deg)'}],{duration:reduce?1:850,easing:'cubic-bezier(.76,0,.18,1)',fill:'both'});
 a.onfinish=()=>{det.classList.remove('on');detAnims.forEach(x=>x.cancel());a.cancel();detAnims=[];SH.open=false;root.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})};
}
$('dclose').addEventListener('click',closeDetail);
addEventListener('keydown',e=>{if(e.key==='Escape')closeDetail()});


// ---- rate limiter demo (shown inside the Distributed Rate Limiter details) ----
const RL={mode:'token',lim:5,win:5,rate:1,tokens:5,last:0,wStart:0,wCount:0,hits:[],n:0,raf:0};
const RL_DESC={
 token:'The bucket holds 5 tokens and refills 1 per second. Each request spends a token, so short bursts pass until it runs dry.',
 fixed:'5 requests per 5-second window. The counter resets at each window boundary, so bursts can double up right at the edge.',
 sliding:'5 requests in any rolling 5 seconds. Each accepted request stays on the timeline until it slides out the left side.'
};
const rlEl=$('rl');
rlEl.querySelector('.rl-toks').innerHTML='<i class="tok"></i>'.repeat(RL.lim);
const toks=[...rlEl.querySelectorAll('.tok')];
function rlReset(mode){
 if(mode)RL.mode=mode;const t=performance.now()/1000;
 RL.tokens=RL.lim;RL.last=t;RL.wStart=Math.floor(t/RL.win)*RL.win;RL.wCount=0;RL.hits=[];RL.n=0;
 $('rl-log').innerHTML='';$('rl-track').innerHTML='';
 rlEl.querySelectorAll('.rl-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.m===RL.mode));
 rlEl.querySelectorAll('[data-v]').forEach(v=>v.hidden=v.dataset.v!==RL.mode);
 $('rl-desc').textContent=RL_DESC[RL.mode];
}
function rlTick(){
 const t=performance.now()/1000;
 if(RL.mode==='token'){RL.tokens=Math.min(RL.lim,RL.tokens+(t-RL.last)*RL.rate);RL.last=t}
 else if(RL.mode==='fixed'){const ws=Math.floor(t/RL.win)*RL.win;if(ws!==RL.wStart){RL.wStart=ws;RL.wCount=0}}
 else RL.hits=RL.hits.filter(h=>{const keep=t-h.t<RL.win;if(!keep)h.el.remove();return keep});
 return t;
}
function rlRequest(){
 const t=rlTick();let ok,info;
 if(RL.mode==='token'){ok=RL.tokens>=1;if(ok){RL.tokens-=1;const k=Math.floor(RL.tokens);info=`${k} token${k===1?'':'s'} left`}else info=`retry in ${((1-RL.tokens)/RL.rate).toFixed(1)}s`}
 else if(RL.mode==='fixed'){ok=RL.wCount<RL.lim;if(ok){RL.wCount++;info=`${RL.wCount}/${RL.lim} this window`}else info=`window resets in ${(RL.wStart+RL.win-t).toFixed(1)}s`}
 else{ok=RL.hits.length<RL.lim;if(ok){const el=document.createElement('i');$('rl-track').appendChild(el);RL.hits.push({t,el});info=`${RL.hits.length}/${RL.lim} in the last ${RL.win}s`}else info=`retry in ${(RL.hits[0].t+RL.win-t).toFixed(1)}s`}
 RL.n++;
 const li=document.createElement('li');li.className=ok?'ok':'no';li.textContent=`#${RL.n}  ${ok?'200 OK':'429 Too Many Requests'}  (${info})`;
 const log=$('rl-log');log.prepend(li);while(log.children.length>5)log.lastChild.remove();
 if(!ok){const v=rlEl.querySelector('.rl-vis');v.classList.remove('rl-shake');void v.offsetWidth;v.classList.add('rl-shake')}
}
function rlFrame(){
 if(!SH.open||rlEl.hidden){RL.raf=0;return}
 RL.raf=requestAnimationFrame(rlFrame);const t=rlTick();
 if(RL.mode==='token')toks.forEach((k,i)=>k.style.setProperty('--f',clamp(RL.tokens-i,0,1).toFixed(2)));
 else if(RL.mode==='fixed'){$('rl-bar').style.width=((t-RL.wStart)/RL.win*100)+'%';$('rl-count').textContent=RL.wCount+'/'+RL.lim}
 else RL.hits.forEach(h=>h.el.style.left=(100-(t-h.t)/RL.win*100)+'%');
}
rlEl.querySelectorAll('.rl-tabs button').forEach(b=>b.addEventListener('click',()=>rlReset(b.dataset.m)));
$('rl-send').addEventListener('click',rlRequest);
$('rl-burst').addEventListener('click',()=>{for(let i=0;i<8;i++)setTimeout(rlRequest,i*90)});

// ---- margin notes ----
let notes=[];
function placeNotes(){
 const box=$('notes'),was=notes.map(n=>n.on);box.innerHTML='';notes=[];
 const docH=Math.max(document.body.scrollHeight,root.scrollHeight),W=root.clientWidth;
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('width',W);svg.setAttribute('height',docH);box.appendChild(svg);
 NOTES.forEach((n,i)=>{
  const el=n.el();if(!el)return;
  const div=document.createElement('div');div.className='mnote';div.textContent=n.text;box.appendChild(div);
  const w=div.offsetWidth,h=div.offsetHeight,r=doc(el);
  let {x,y}=n.pos({left:r.l,right:r.r,top:r.t,bottom:r.b},w,h);x=clamp(x,12,W-w-12);div.style.left=x+'px';div.style.top=y+'px';
  const tc={x:r.cx,y:r.cy},nc={x:x+w/2,y:y+h/2};
  let s={x:clamp(tc.x,x,x+w),y:clamp(tc.y,y,y+h)},e={x:clamp(nc.x,r.l,r.r),y:clamp(nc.y,r.t,r.b)};
  const dx=s.x-e.x,dy=s.y-e.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  e={x:e.x+ux*7,y:e.y+uy*7};s={x:s.x-ux*5,y:s.y-uy*5};
  const c={x:(s.x+e.x)/2-uy*L*.22,y:(s.y+e.y)/2+ux*L*.22},a=Math.atan2(e.y-c.y,e.x-c.x),hd=k=>({x:e.x+Math.cos(a+k)*9,y:e.y+Math.sin(a+k)*9});
  const h1=hd(2.6),h2=hd(-2.6);
  const path=document.createElementNS(NS,'path');
  path.setAttribute('d',`M${f1(s.x)} ${f1(s.y)} Q${f1(c.x)} ${f1(c.y)} ${f1(e.x)} ${f1(e.y)} M${f1(h1.x)} ${f1(h1.y)} L${f1(e.x)} ${f1(e.y)} L${f1(h2.x)} ${f1(h2.y)}`);
  svg.appendChild(path);const len=path.getTotalLength();path.style.strokeDasharray=len;
  const on=!!was[notes.length]||reduce;path.style.strokeDashoffset=on?0:len;if(on)div.classList.add('on');
  notes.push({div,path,el,gate:n.gate,on});
 });
}
function checkNotes(){
 for(const n of notes){
  if(n.on)continue;const g=n.gate();if(g&&g.classList.contains('fade')&&!g.classList.contains('shown'))continue;
  const r=n.el.getBoundingClientRect();if(r.top<innerHeight*.85&&r.bottom>0){n.on=true;n.div.classList.add('on');n.path.style.strokeDashoffset=0}
 }
}

// ---- optional nib sound (off by default) ----
const SND={on:false,ctx:null,g:null,bp:null};
try{SND.on=localStorage.getItem('pen-sound')==='1'}catch(e){}
function noiseBuf(ctx,sec){const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let br=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;br=(br+.02*w)/1.02;d[i]=w*.55+br*3}return b}
function initAudio(){
 if(SND.ctx)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 const ctx=new C(),src=ctx.createBufferSource(),hp=ctx.createBiquadFilter(),bp=ctx.createBiquadFilter(),g=ctx.createGain();
 src.buffer=noiseBuf(ctx,2);src.loop=true;hp.type='highpass';hp.frequency.value=900;bp.type='bandpass';bp.frequency.value=2600;bp.Q.value=.9;g.gain.value=0;
 src.connect(hp);hp.connect(bp);bp.connect(g);g.connect(ctx.destination);src.start();
 Object.assign(SND,{ctx,g,bp});
}
function penSound(speed,down){
 if(!SND.ctx||!SND.on)return;const t=SND.ctx.currentTime,k=Math.min(1,speed/14);
 SND.g.gain.setTargetAtTime(down?k*.16*(.8+Math.random()*.4):0,t,.03);
 SND.bp.frequency.setTargetAtTime(1800+k*2200,t,.05);
}
function flipSound(){
 if(!SND.ctx||!SND.on)return;const ctx=SND.ctx,t=ctx.currentTime,src=ctx.createBufferSource(),lp=ctx.createBiquadFilter(),g=ctx.createGain();
 src.buffer=noiseBuf(ctx,.6);lp.type='lowpass';lp.frequency.setValueAtTime(5000,t);lp.frequency.exponentialRampToValueAtTime(500,t+.5);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.06);g.gain.exponentialRampToValueAtTime(.001,t+.55);
 src.connect(lp);lp.connect(g);g.connect(ctx.destination);src.start(t);src.stop(t+.6);
}
function setSound(on){
 SND.on=on;try{localStorage.setItem('pen-sound',on?'1':'0')}catch(e){}
 $('snd').setAttribute('aria-pressed',on);$('snd-t').textContent=on?'sound on':'sound off';
 if(on){initAudio();if(SND.ctx&&SND.ctx.state==='suspended')SND.ctx.resume()}else if(SND.g)SND.g.gain.setTargetAtTime(0,SND.ctx.currentTime,.02);
}
$('snd').addEventListener('click',()=>setSound(!SND.on));
if(SND.on){$('snd').setAttribute('aria-pressed','true');$('snd-t').textContent='sound on';const wake=()=>{setSound(true);removeEventListener('pointerdown',wake);removeEventListener('keydown',wake)};addEventListener('pointerdown',wake);addEventListener('keydown',wake)}

// ---- page flip when jumping to a section ----
let flipping=false;
function flipTo(el,id){
 const y=id==='top'?0:el.getBoundingClientRect().top+scrollY-80;
 if(reduce||flipping){scrollTo(0,y);return}
 flipping=true;flipSound();const f=$('flip');f.style.visibility='visible';
 const a=f.animate([{transform:'perspective(1800px) rotateY(-90deg)',filter:'brightness(.8)'},{transform:'perspective(1800px) rotateY(0deg)',filter:'brightness(1)'}],{duration:380,easing:'cubic-bezier(.55,0,.8,.3)',fill:'both'});
 a.onfinish=()=>{
  scrollTo({top:y,behavior:'instant'});
  const b=f.animate([{transform:'perspective(1800px) rotateY(0deg)',filter:'brightness(1)'},{transform:'perspective(1800px) rotateY(90deg)',filter:'brightness(.8)'}],{duration:440,easing:'cubic-bezier(.2,.7,.4,1)',fill:'both'});
  b.onfinish=()=>{f.style.visibility='hidden';a.cancel();b.cancel();flipping=false};
 };
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a||a.closest('.detail'))return;
 const id=a.getAttribute('href').slice(1),el=id&&$(id);if(!el)return;
 e.preventDefault();flipTo(el,id);
});

// ---- loop ----
let frameN=0;
function frame(now){
 requestAnimationFrame(frame);
 let tg=null;
 if(!introDone){tg=introStep(now)}
 if(introDone){
  const T=targetV();if(T>V){V+=(T-V)*.22;if(T-V<.05)V=T}updatePieces();
  if(dip)tg=dipStep(now);
  if(!tg&&drawPen)tg=drawPen;
  if(!tg&&!idle&&!drawing&&!dip&&!SH.open&&!reduce&&now-lastAct>IDLE_MS&&document.visibilityState==='visible')startIdle(now);
  if(!tg&&idle)tg=idleStep(now);
  if(!tg)tg=scrollPen();
 }
 if(tg)renderPen(tg.x,tg.y,tg.lift);else penSound(0,false);
 renderInks(now);
 if((++frameN&7)===0)checkNotes();
 $('nav').classList.toggle('scrolled',scrollY>20);
}
addEventListener('scroll',()=>{if(!introDone&&!reduce)finishIntro()},{passive:true});
let rt;
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const v0=V;measureShelf();sizePen();sizeWord();sizeScribble();build();placeNotes();V=Math.max(v0,targetV());updatePieces()},150)});

function start(){
 measureShelf();setCaption(((SH.s%N)+N)%N,1);requestAnimationFrame(shelfFrame);
 sizePen();sizeWord();sizeScribble();build();placeNotes();
 $('hi').classList.add('ready');
 if(reduce){
  finishIntro();STROKES.forEach(s=>drawStroke(s,s.pts.length-1));
  written.forEach(e=>e.style.color=INK);
  V=Infinity;pieces.forEach(p=>{p.apply(1);(p.trig||[]).forEach(t=>t.els.forEach(e=>e.classList.add('shown')))});
  placeNotes();
  return;
 }
 pen.classList.add('on');
 makeIntro();
 if(scrollY>2){finishIntro()}
 introT0=performance.now();
 V=targetV();
 requestAnimationFrame(frame);
}
const ready=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
ready.then(()=>requestAnimationFrame(start));
}