// Only public, unauthenticated GitHub data. Shared by browser and Worker.
const ghUser='Amritanshu355'
const ghPaths={
 profile:'/users/'+ghUser,
 repos:'/users/'+ghUser+'/repos?type=owner&sort=pushed&per_page=100',
 orgs:'/users/'+ghUser+'/orgs?per_page=100',
 pulls:'/search/issues?q=author%3A'+ghUser+'+is%3Apr+is%3Apublic&sort=updated&order=desc&per_page=100'
}
const syncInterval=300000
const validName=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9._-]*$/i.test(s)
const shortText=s=>typeof s==='string'?s.slice(0,350):''
function cleanGithub(key,raw){
 if(key==='profile'){
  if(raw.login!==ghUser)throw Error('Wrong account')
  return {followers:raw.followers,count:raw.public_repos}
 }
 if(key==='repos')return raw.filter(r=>r.private===false&&r.owner?.login===ghUser&&validName(r.name)&&!/^Churn_Prediction_of_Customers$/i.test(r.name)).map(r=>({name:r.name,description:shortText(r.description),stars:r.stargazers_count,language:shortText(r.language),push:r.pushed_at,fork:r.fork,archived:r.archived}))
 if(key==='orgs')return raw.filter(o=>validName(o.login)).map(o=>o.login)
 if(raw.incomplete_results)throw Error('Incomplete results')
 const rows=raw.items.flatMap(p=>{
  const match=/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/pull\/(\d+)$/.exec(p.html_url)
  if(!match||!p.pull_request||p.user?.login!==ghUser||!p.title)return []
  return [[match[1],Number(match[2]),p.pull_request.merged_at?'Merged':p.state==='open'?'Open':'Closed',shortText(p.title)]]
 })
 return {rows,total:raw.total_count}
}
async function publicGithub(key){
 const response=await fetch('https://api.github.com'+ghPaths[key],{credentials:'omit',referrerPolicy:'no-referrer',headers:{Accept:'application/vnd.github+json',...(typeof document==='undefined'?{'User-Agent':'Amritanshu355-Portfolio'}:{})},signal:AbortSignal.timeout(9000)})
 if(!response.ok)throw Error('GitHub unavailable')
 return {time:Date.now(),data:cleanGithub(key,await response.json())}
}
