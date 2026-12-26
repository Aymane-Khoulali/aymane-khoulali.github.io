const projects=[
['Arabic Legal Extraction','NLP','Python · Qwen2.5 · Ollama','Extracting case numbers, rulings and compensation amounts from Arabic court decisions.','At Morocco’s Ministry of Justice, I integrated a teammate’s OCR work with a locally deployed Qwen2.5:7B model. The documents stayed local throughout processing.','For case numbers, I used Python rules to extract a predictable pattern. They returned the correct number on all 10 documents in our test set. We did not measure that result across all fields or unseen documents.','extraction-juridique-pfa'],
['EchoGuard','ML','FMCW radar · MiniRocket · XGBoost','Can radar tell a fall from someone bending down to pick up an object?','I built a camera-free classifier for six activities using radar recordings. I found that the signal discarded during filtering still contained useful clues about slow movements.','Adding those clues improved Macro F1 by 0.33 percentage points on average when I held out entire participants. EchoGuard placed 5th on the Deep.Lab ReHAct 2026 Track 3 private leaderboard with a Macro F1 of 0.92522.','echoguard'],['ComplainSense','NLP','Python · Classification · LLMs','Routing financial complaints and highlighting the words behind each recommendation.','My teammate and I built a complaint triage system that can defer uncertain cases to a human. A single confidence threshold missed differences between categories.','On the same 20 fictional examples, our revised routing rule improved from 12 to 18 correct decisions and retained all five cases requiring review. This was a controlled comparison on a small set.','complainsense'],
['ChainTrace','Data','Neo4j · PostgreSQL · Python','Tracing paths across 58,097 Bitcoin transactions and 71,732 connections.','I led architecture and integration for a team comparing graph and relational databases. We loaded the same validated data and checked that equivalent queries returned matching results.','Neo4j made multi-hop paths easier to express. PostgreSQL returned results faster on our tested workload. Removing one index slowed selected upstream queries by roughly 13×.','chaintrace'],
['BuyerPulse','ML','Python · Scikit-learn · Streamlit','Predicting which customers will buy again within 60 days.','Ghizlane Chahid and I turned over a million invoice lines into monthly customer snapshots and compared ten models. Our stacking ensemble achieved a ROC-AUC of 0.8004 on 15,830 held-out snapshots.','At a threshold of 0.50, the model achieved 77.90% precision but only 36.46% recall. We built a dashboard to explore how lowering the threshold changes that trade-off.','buyerpulse'],['Rentique','ML','Java · Hibernate · MySQL','Forecasting weekly rental demand by vehicle category inside a fleet management application.','We connected a four-week forecast to pricing recommendations. The forecasting module compares Ridge regression with seasonal and moving-average baselines.','When a category has fewer than 104 weeks of history or 1,000 fulfilled rental starts, the application reports insufficient data. We used synthetic histories to demonstrate the feature.','rentique'],['FraudLens','Systems','Azure Functions · React','Scoring synthetic transactions and showing which rules triggered each risk score.','My teammate and I built a Python API on Azure Functions and a React dashboard with Microsoft Entra ID. Azure Table Storage keeps the scoring history.','When our subscriptions blocked Static Web Apps, we hosted the frontend on Azure Storage. We added Application Insights to track request counts, failures and response time.','fraudlens'],
['ClaimShield','Systems','PHP · MySQL · PHPUnit','Managing insurance claims with role-based permissions and an audit trail.','I led the technical work on a four-person team. We separated the responsibilities of customers, adjusters, managers and administrators throughout the claims process.','We tested who could view or modify each claim, checked database privileges and documented how to investigate incidents and recover data.','claimshield']
];
const $=s=>document.querySelector(s),dialog=$('dialog')
function openCase(){let i=projects.findIndex(p=>slug(p[0])===location.hash);if(i<0){dialog.close();return}
let [title,cat,tech,summary,a,b,repo]=projects[i];$('dialog .meta').textContent=tech;$('article').innerHTML='<h2>'+title+'</h2><p>'+a+'</p><p>'+b+'</p>'+(repo?'<a class=cta href="https://github.com/Aymane-Khoulali/'+repo+'">View on GitHub</a>':'');dialog.showModal()}
const slug=t=>'#project-'+t.toLowerCase().replaceAll(' ','-')
dialog.onclose=()=>{if(location.hash.startsWith('#project-'))history.replaceState(null,'','#projects')}
window.onhashchange=openCase
const palette=['#b5a1ff','#61e7d4','#ff9384','#9ebdff','#ffbd61','#bb9cff','#67d5ff','#89e39f']
function draw(c,i){c.width=1000;c.height=416;let g=c.getContext('2d'),col=palette[i];g.fillStyle=col+'20';g.fillRect(0,0,1000,416);g.translate(500,208);g.strokeStyle=col;g.fillStyle=col
for(let j=0;j<48;j++){g.globalAlpha=.28+.7*j/48;g.lineWidth=1.8;g.beginPath()
if(i===0){g.rotate(.025);g.roundRect(-108+j*2,-149,208,260,14)}
if(i===1||i===5){for(let k=-500;k<=500;k+=2)g.lineTo(k,Math.sin(k/54+j*.047)*Math.exp(-k*k/85000)*152+j*2-48)}
if(i===2||i===7){g.rotate(.08);g.ellipse(0,0,170,55+j,0,0,7)}
if(i===3||i===6){let x=Math.sin(j*32)*380,y=Math.cos(j*91)*166;g.arc(x,y,4+j%10,0,7);g.fill();g.moveTo(x,y);g.lineTo(Math.sin((j+3)*32)*380,Math.cos((j+3)*91)*166)}
if(i===4){g.fillRect(j*15-360,130,9,-80-145*Math.pow(Math.sin(j/9),2)-j)}
g.stroke()}}
function render(cat){$('.grid').replaceChildren();projects.forEach(([title,type,tech,summary],i)=>{if(cat!='All'&&type!==cat)return;let a=document.createElement('a');a.className='card';a.href=slug(title);a.innerHTML='<div class=cover><canvas class=art aria-hidden=true></canvas></div><div class=desc><span class=meta>'+tech+'</span><strong>'+title+'</strong><span class=summary>'+summary+'</span><span class=more>View project</span></div>';$('.grid').append(a);applyCover(a.firstChild,i)})}
for(let cat of ['All','ML','NLP','Data','Systems']){let btn=document.createElement('button');btn.textContent=cat;btn.setAttribute('aria-pressed',cat==='All');btn.onclick=()=>{for(let b of $('.filters').children)b.setAttribute('aria-pressed',b===btn);render(cat)};$('.filters').append(btn)}
render('All');openCase()
const canvas=$('#knot'),ctx=canvas.getContext('2d'),{sin,cos}=Math,pts=[]
for(let j=0;j<340;j++){let t=j*Math.PI/170;for(let k=0;k<40;k++){let u=k*Math.PI/20,r=2+.79*cos(3*t)+.47*cos(u);pts.push([r*cos(2*t),r*sin(2*t),1.12*sin(3*t)+.48*sin(u),k])}}
function frame(ms){let w=canvas.clientWidth,h=canvas.clientHeight,s=Math.min(w,h)*.152;if(canvas.width!==w*2||canvas.height!==h*2){canvas.width=w*2;canvas.height=h*2}ctx.setTransform(2,0,0,2,w,h);ctx.clearRect(-w,-h,w*2,h*2);let t=ms*.00013+.32
for(let [x,y,z,k] of pts){let a=x*cos(t)-y*sin(t),b=y*cos(t)+x*sin(t),d=b*.62+z*.78;ctx.globalAlpha=Math.min(1,.5+d*.17);ctx.fillStyle=k<7?'#69f4dd':k<20?'#9eacff':'#bc83ff';let r=(1.85+.34*d)*s/75;ctx.fillRect(a*s,(b*.78-z*.62)*s,r,r)}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(frame)}
frame(0);window.onresize=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)frame(0)}
function applyCover(box,i){
 const src=['legal-cover-clean.webp','echoguard-cover-clean.webp','https://raw.githubusercontent.com/Aymane-Khoulali/complainsense/feat/ml-llm-integration/docs/assets/complainsense-thumbnail.png','chaintrace-cover-clean.webp','buyerpulse-cover-clean.webp','rentique-clean.webp','fraudlens-clean.webp','claimshield-clean.webp'][i]
 const img=new Image()
 img.loading="eager"
 img.className='art'
 img.alt=''
 img.style.opacity="0"
 img.onload=()=>{img.style.opacity="1"}
 img.onerror=()=>img.remove()
 draw(box.firstChild,i)
 box.append(img)
 img.src=src
}
