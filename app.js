fetch('data.json').then(r=>r.json()).then(D=>{
const SEC=D.sections,CH=D.chapters;
const box=document.getElementById('chapters'),fr=[];
CH.forEach((c,i)=>{const s=document.createElement('section');s.className='ch';s.dataset.alt=c.a;
 s.innerHTML=`<div class="cx"><p>${c.t}</p></div><iframe title="${c.f}" scrolling="no"></iframe>`;
 box.appendChild(s);const fq=s.querySelector('iframe');fq.srcdoc=SEC[c.f];fr.push(fq)});
addEventListener('message',e=>{if(!e.data||!e.data.story)return;const f=fr.find(x=>x.contentWindow===e.source);if(f)f.style.height=Math.max(300,e.data.h)+'px'});
// entry signal for animated sections
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&!en.target._sent){en.target._sent=1;en.target.contentWindow.postMessage({enter:1},'*')}}),{threshold:.25});
fr.forEach(f=>{io.observe(f);f.addEventListener('load',()=>{if(f._sent)f.contentWindow.postMessage({enter:1},'*')})});
// kpi count up
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;const kp=[...document.querySelectorAll('[data-n]')];if(RM)kp.forEach(k=>k.textContent=(+k.dataset.n).toLocaleString('en-US'));const t0=performance.now();
kp.forEach(k=>k.textContent=(+k.dataset.n).toLocaleString('en-US'));
// altimeter
const A0=5000,A1=8850,alt=document.getElementById('alt'),mk=document.getElementById('mk'),rd=document.getElementById('rd'),fl=document.getElementById('fl');
const secs=[document.getElementById('s0'),...box.children,document.getElementById('sm')];
secs.forEach(s=>{const k=document.createElement('div');k.className='tk';k.style.bottom=((s.dataset.alt-A0)/(A1-A0)*100)+'%';alt.appendChild(k)});
function upd(){const y=scrollY+innerHeight*.45,P=secs.map(s=>[s.getBoundingClientRect().top+scrollY,+s.dataset.alt]);let a=A0;
 if(y>=P[P.length-1][0]){a=A1}else{for(let i=0;i<P.length-1;i++)if(y>=P[i][0]&&y<P[i+1][0]){a=P[i][1]+(P[i+1][1]-P[i][1])*(y-P[i][0])/(P[i+1][0]-P[i][0]);break}}
 const p=(a-A0)/(A1-A0)*100;mk.style.bottom=`calc(${p}% - 6px)`;rd.style.bottom=`calc(${p}% - 8px)`;fl.style.height=p+'%';document.querySelector('#alt .hi').style.visibility=p>92?'hidden':'visible';document.querySelector('#alt .lo').style.visibility=p<8?'hidden':'visible';rd.textContent=(Math.round(a/10)*10).toLocaleString('en-US')+' m'}
let sq=0;addEventListener('scroll',()=>{if(!sq){sq=1;requestAnimationFrame(()=>{sq=0;upd()})}},{passive:true});addEventListener('resize',upd);upd();
}).catch(e=>{document.body.insertAdjacentHTML('beforeend','<p style="padding:40px;color:#ffd83d;font:14px monospace">data.json did not load. Serve this folder over http (GitHub Pages or a local server).</p>')});
