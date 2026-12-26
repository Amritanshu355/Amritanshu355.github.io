const $=id=>document.getElementById(id)
const projects=[
['OpenFix AI','Private · Python / Docker / Groq','An AI coding agent that takes a GitHub issue, tests a proposed fix in Docker and generates a patch for human review.',''],
['Quantum Risk Analyzer','Python / Streamlit','A dashboard for exploring how a sample bank could prioritize security upgrades and estimate migration costs.','Quantum-Risk-Analyzer'],
['MatRisk Architecture','React / FastAPI','Connects material properties and failure predictions to financial exposure so users can explore risk in one dashboard.','MatRisk-Architecture'],
['AI-Powered Test Automation','Public · TypeScript / Playwright / Selenium','I built a framework for testing web interfaces and REST APIs. When a page changes and a selector breaks, it asks a model for a replacement and checks it against the page.','Ai-powered-test-automation-framework-Web-API-Testing']]
$('projects').innerHTML=projects.map(([name,stack,desc,repo],i)=>`<article><div class="art"><canvas width="1000" height="600" role="img" aria-label="${['Coding robot on a floating platform','Electrons orbiting a glowing nucleus','A rotating crystal lattice','Automated checks running in a browser'][i]}"></canvas></div><div><h3>${name}</h3><small>${stack}</small><p>${desc}</p>${repo?'<a class="line" href="https://github.com/Amritanshu355/'+repo+'">View repository</a>':'<details><summary>How it works</summary><p>OpenFix clones a public repository in isolation, selects relevant files and asks a language model for edits. It runs tests and saves a diff. Opening a draft pull request requires human approval.</p></details>'}</div></article>`).join('')
function menu(open){$('nav').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',String(open));$('menu').textContent=open?'Close':'Menu'}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('email').textContent);$('copy').textContent='Copied!'}catch{let range=document.createRange();range.selectNodeContents($('email'));getSelection().removeAllRanges();getSelection().addRange(range);$('copy').textContent='Email selected'}setTimeout(()=>$('copy').textContent='Copy email',2300)}
const canvas=document.querySelector('.hero canvas'),ctx=canvas.getContext('2d')
let drops,frame,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true
function resize(){canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;drops=Array.from({length:Math.ceil(canvas.width/7)},()=>[Math.random()*canvas.width,Math.random()*canvas.height,Math.random()*14+5])}
resize();window.addEventListener('resize',resize)
function rain(t){let dt=Math.min(t-last,40);last=t;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='rgba(238,233,245,.18)';ctx.beginPath();for(let d of drops){d[1]+=d[2]*dt*.044;d[0]-=d[2]*dt*.009;if(d[1]>canvas.height){d[1]=-20;d[0]=Math.random()*(canvas.width+160)}ctx.moveTo(d[0],d[1]);ctx.lineTo(d[0]-d[2]*.2,d[1]+d[2])}ctx.stroke();frame=requestAnimationFrame(rain)}
function play(){document.documentElement.classList.toggle("still",paused);cancelAnimationFrame(frame);$('pause').textContent=paused?'Play motion':'Pause motion';if(!paused&&visible)frame=requestAnimationFrame(rain)}
$('pause').onclick=()=>{paused=!paused;play()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(canvas);play()

