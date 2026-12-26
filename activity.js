const profileUrl='https://github.com/'+ghUser
function el(tag,value,cls){
 const node=document.createElement(tag)
 if(value)node.textContent=value
 if(cls)node.className=cls
 return node
}
function renderActivity(key,record){
 const data=record.data
 if(key==='pulls'){
  if(JSON.stringify(changes)!==JSON.stringify(data.rows)){
   changes=data.rows
   renderMetrics()
   renderPulls(activeFilter)
  }
  $('prHeading').textContent=data.total>data.rows.length?'Latest '+data.rows.length+' of '+data.total+' pull requests':'Pull requests'
  $('syncNote').textContent=(Date.now()-record.time>syncInterval+30000?'Saved pull requests':'GitHub pull requests')+' · '+new Date(record.time).toLocaleString()
 }
 if(key==='profile'){
  const box=$('githubProfile'),link=el('a','@'+ghUser,'row')
  link.href=profileUrl
  const pic=el('img');pic.alt='';pic.src=profileUrl+'.png?size=100';pic.width=48;pic.height=48;pic.referrerPolicy='no-referrer'
  link.prepend(pic)
  box.replaceChildren(link,el('small',data.count+' public repositories · '+data.followers+' followers'))
  box.hidden=false
 }
 if(key==='orgs'){
  const container=$('memberships')
  container.replaceChildren()
  for(const login of data){
   if(login.toLowerCase()==="blixtrade")continue
   const a=el('a',null,'row');a.href='https://github.com/'+login
   const img=el('img',null,'crest');img.src=a.href+'.png?size=144';img.alt='';img.referrerPolicy='no-referrer'
   a.append(img,el('strong',login));container.append(a)
  }

 }
 if(key==='repos'){
  const list=$('repoList');list.replaceChildren()
  const recent=data.filter(r=>!r.archived&&!r.fork&&r.name!==ghUser)
  for(const repo of recent.slice(0,8)){
   const a=el('a',null,'repoEntry');a.href=profileUrl+'/'+repo.name
   a.append(el('strong',repo.name),el('span',repo.description),el('small',[repo.language,'★ '+repo.stars,'Pushed '+new Date(repo.push).toLocaleDateString()].filter(Boolean).join(' · ')))
   list.append(a)
  }
  $('latest').hidden=!recent.length
  for(const [i,project] of projects.entries()){
   const repo=data.find(r=>r.name===project[3])
   if(!repo)continue
   const card=$('project'+i)
   let meta=card.querySelector('.repoMeta')
   if(!meta){meta=el('small',null,'repoMeta');card.querySelector('a').before(meta)}
   meta.textContent='★ '+repo.stars+' · Last push '+new Date(repo.push).toLocaleDateString()
  }
 }
}
let updating=false,lastUpdate=0
async function syncActivity(){
 if(document.hidden||updating||Date.now()-lastUpdate<syncInterval)return
 updating=true;lastUpdate=Date.now()
 try{
  await Promise.all(Object.keys(ghPaths).map(async key=>{
   let record
   if(!record||Date.now()-record.time>syncInterval+30000){
    try{record=await publicGithub(key)}catch{}
   }
   if(record)renderActivity(key,record)
   else if(key==='pulls'&&!$('syncNote').textContent.startsWith('Saved'))$('syncNote').textContent='Saved activity · '+$('syncNote').textContent
  }))
 }finally{updating=false}
}
syncActivity()
setInterval(syncActivity,syncInterval)
document.addEventListener('visibilitychange',syncActivity)
