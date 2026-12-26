let changes=[["google/uuid",241,"Closed","return independent buffers when marshaling null UUIDs"],["blixtrade/pumpfun-dev-checker",9,"Merged","Show a dash for creator trades without a timestamp"],["markedjs/marked",4506,"Merged","preserve literal tilde-prefixed CLI config filenames"],["clipy-recorder/clipy",1120,"Open","attach standalone Arabic punctuation to the preceding word"],["antchfx/xpath",209,"Closed","Fix #110: Example code on pkg.go.dev site fails in playground"],["AryanPatelx/free-model-aggregator",47,"Merged","Fix #5: Preserve explicit tool_choice none in OpenAI and Anthropic conversions"],["prodoxx/compose",657,"Open","Fix spec-check for clauses that reference the feature’s own criteria"],["suffolklitsa/ma-lit-bills",26,"Open","Match plural forms of whole topic phrases"]]
function choices(id,items,select){
 const bar=$(id)
 items.forEach(label=>{
  const button=document.createElement('button')
  button.type='button';button.textContent=label
  button.onclick=()=>{for(const child of bar.children)child.setAttribute('aria-pressed',child===button);select(label)}
  bar.append(button)
 })
 bar.firstChild.click()
}
const statuses=['All','Merged','Open','Closed']
const filtered=status=>changes.filter(item=>status==='All'||item[2]===status)
function renderMetrics(){$('metrics').innerHTML=statuses.map(s=>'<span><b>'+filtered(s).length+'</b>'+(s==='All'?'Authored':s)+'</span>').join('')
}
renderMetrics()
let activeFilter='All'
function renderPulls(status){
 activeFilter=status
 $('prs').replaceChildren()
 for(const [repo,n,state,title] of filtered(status).sort((a,b)=>statuses.indexOf(a[2])-statuses.indexOf(b[2]))){
 const a=document.createElement('a');a.href='https://github.com/'+repo+'/pull/'+n;a.className='pr'
 a.innerHTML='<strong></strong><span></span><b class="badge"></b>'
 a.children[0].textContent=repo+' #'+n;a.children[1].textContent=title[0].toUpperCase()+title.slice(1);a.children[2].textContent=state;a.children[2].classList.add(state.toLowerCase());$('prs').append(a)
 }
}
choices('filter',statuses,renderPulls)
const notes=['','I used Streamlit to connect a sample bank’s migration assumptions with estimated costs and priorities.','The React dashboard calls a FastAPI backend to connect material properties with financial risk.','I wrote Playwright tests in TypeScript for browser flows and API responses. If a selector fails, the framework sends the selector, an element description and a page excerpt to Hugging Face. Playwright then checks that the suggested element appears.']
document.querySelectorAll('article').forEach((a,i)=>{
 a.id='project'+i
 const link=a.querySelector('a')
 if(i===0){a.querySelector('summary').textContent='How I built it';a.lastElementChild.insertAdjacentHTML('beforeend','<a class="line" href="#contact">Ask about OpenFix AI</a>')}
 else link.insertAdjacentHTML('beforebegin','<details><summary>How I built it</summary><p>'+notes[i]+'</p></details>')
})
const skills={
 Python:['I use Python to connect repository analysis, model calls and patch validation in OpenFix AI.',0],
 Docker:['Each repair attempt runs in a container so project dependencies stay isolated.',0],
 Groq:['I use Groq to run language model requests for code changes without loading a large model on my laptop.',0],
 Streamlit:['I created a dashboard for exploring migration priorities and costs.',1],
 React:['I use React to build interactive views of materials and risk data.',2],
 FastAPI:['I use FastAPI to connect the risk analysis backend with its web dashboard.',2],
 TypeScript:['I wrote a reusable locator in TypeScript that retries a failed selector and reports which replacement worked.',3],
 Playwright:['I use Playwright to run browser tests and check REST API status codes and response data.',3],
 SQL:['My SQL training covers joins, common table expressions and window functions.','about'],
 Git:['OpenFix AI uses Git to check out a repository and capture proposed changes as a patch for review.',0],
 'GitHub Actions':['My test automation workflow runs browser and API tests on pull requests and splits the work across parallel jobs.',3],
 Java:['I studied Java through the Oracle Java Programming course, alongside my computer science degree.','about'],
 'C++':['I practice algorithms and data structures in C++, including sorting and array problems.','practice'],
 JavaScript:['I wrote the interactions on this portfolio in JavaScript, including the skill selector, project animations and pull request filters.','work'],
 Linux:['I use Linux environments to run project tests in isolated Docker containers.',0],
 PostgreSQL:['PostgreSQL is part of my database toolkit. My SQL practice covers joins, common table expressions and window functions.','about'],
 PyTorch:['I’m exploring how neural networks learn in PyTorch, from tensor operations to gradients and training loops.','profile'],
 TensorFlow:['I’ve worked with TensorFlow and Keras to prepare text for machine learning using tokenization.','profile'],
 'Power BI':['I use Power BI and Excel for business analysis and reporting.','about']
}
function avatar(label){
 const src=label.replace('++','plusplus').toLowerCase().replace(/[^a-z]/g,'')+'.svg'
 return '<span class="avatar"><img alt="" src="'+src+'"></span>'
}
// Each ribbon is two identical periods for a seamless sweep.
function skillStage(label){
 const ribbons=['#58dbff','#ff6254'].map((color,j)=>{
  const paths=Array.from({length:12},(_,i)=>{
   const h=24+i*3, y=100+(i-5.5)*2
   return '<path opacity="'+(.22+i*.05)+'" d="M0 '+y+' q70 '+(-h*2)+' 140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0"/>'
  }).join('')
  return '<g class="ribbon r'+j+'" stroke="'+color+'">'+paths+'</g>'
 }).join('')
 const sparks=Array.from({length:14},(_,i)=>'<i style="--a:'+i*360/14+'deg;--reach:'+(75+i%4*12)+'px"></i>').join('')
 return '<div class="skill-stage" aria-hidden="true"><svg viewBox="0 0 560 200" preserveAspectRatio="none" fill="none">'+ribbons+'</svg>'+sparks+avatar(label)+'</div>'
}
choices('tools',Object.keys(skills),label=>{
 const [text,n]=skills[label]
 const destinations={
  about:['#about','About my background'],
  work:['#work','Explore this portfolio'],
  practice:['https://leetcode.com/u/Amritanshu001/','My LeetCode profile'],
  profile:['https://github.com/Amritanshu355','My GitHub profile']
 }
 const [href,title]=destinations[n]||['#project'+n,projects[n][0]]
 $('kit').innerHTML=skillStage(label)+'<h3>'+label+'</h3><p>'+text+'</p><a class="line" href="'+href+'">'+title+'</a>'
})
for(const [i,button] of Array.from($('tools').children).entries()){
 button.insertAdjacentHTML('afterbegin',avatar(button.textContent))
 button.style.setProperty('--delay',Math.floor(i/3)*60+'ms')
 button.addEventListener('pointermove',e=>{
  if(paused||e.pointerType!=='mouse')return
  const box=button.getBoundingClientRect()
  button.style.setProperty('--px',e.clientX-box.left+'px')
  button.style.setProperty('--py',e.clientY-box.top+'px')
 })
}
new IntersectionObserver(([entry])=>{
 $('toolkit').classList.toggle('in-view',entry.isIntersecting)
 if(entry.isIntersecting)$('tools').classList.add('entered')
}).observe($('toolkit'))
const faq=[
 [/cgpa|grade|gpa/i,'My B.Tech CGPA is 7.7/10. I completed my diploma with 8.59/10.'],
 [/graduat|degree|college|education|university/i,'I expect to finish my B.Tech in Computer Science Engineering (Data Science) at Galgotias College of Engineering and Technology in 2027.'],
 [/organization|organisation|blixtrade/i,'I contributed to blixtrade. I fixed a missing timestamp display in pumpfun-dev-checker.'],
 [/open.source|github|pull request|merged/i,'My merged contributions include fixes in marked, pumpfun-dev-checker and free-model-aggregator. See Open source for the pull requests.'],
 [/playwright|selenium|automation|typescript|web test|api test/i,notes[3]],[/quantum/i,notes[1]],[/matrisk|material/i,notes[2]],
 [/security|honeypot/i,'I built a Python honeypot with Flask and SQLite to explore SSH login attempts in a controlled lab.'],
 [/\bai\b|openfix|agent|project/i,'My public test automation framework uses AI to suggest replacements for broken selectors. OpenFix AI is my private coding agent. It proposes fixes for GitHub issues, tests patches in Docker and requires approval before creating a draft PR.'],
 [/skill|language|tool/i,'I work with Python, SQL, TypeScript, Playwright, FastAPI and Docker. Explore the toolkit for examples.'],
 [/email|contact|reach/i,$('email').textContent],[/location|based|live/i,'I’m based in Noida, India.']]
$('ask').onsubmit=e=>{e.preventDefault();$('answer').textContent=faq.find(([rx])=>rx.test($('question').value))?.[1]||'I don’t have a prepared answer for that. Send me a message below.'}
for(const q of ['Which project uses AI?','What have you merged?','When do you graduate?','What’s your CGPA?']){
 const b=document.createElement('button');b.textContent=q;b.onclick=()=>{$('question').value=q};$('suggest').append(b)
}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())

const send=$('send')
const contactStatus=text=>{$('status').textContent=text}
const bodyText=data=>data.message+'\n\n'+data.name+' · '+data.email
$('copyMessage').onclick=async()=>{
 const message=send.elements.message
 if(!message.value.trim()){message.focus();contactStatus('Enter a message to copy.');return}
 try{await navigator.clipboard.writeText(bodyText(Object.fromEntries(new FormData(send))));contactStatus('Copied. Paste into an email to '+$('email').textContent+'.')}
 catch{message.focus();message.select();contactStatus('Message selected. Copy and paste it into your email app.')}
}
send.onsubmit=async e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(send))
 {
  const params=new URLSearchParams({view:'cm',fs:'1',to:$('email').textContent,su:'Portfolio inquiry',body:bodyText(data)})
  contactStatus('Press Send in Gmail. If the tab is blocked, copy the message and email address above. Your text stays here.')
  window.open('https://mail.google.com/mail/?'+params,'_blank','noopener,noreferrer')
  return
 }
}
