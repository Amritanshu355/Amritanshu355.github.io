(()=>{
 const {sin,cos,PI}=Math, tau=2*PI
 const ice='#79eaff',red='#ff5144',white='#eafaff'
 const range=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 const scenes=[...document.querySelectorAll('.art canvas')].map((node,id)=>{
  const c=node.getContext('2d')
  const state={node,id,c,active:false,t:0,x:0,y:0,tx:0,ty:0}
  const frame=node.parentNode
  frame.addEventListener('pointermove',e=>{
   const b=frame.getBoundingClientRect()
   state.tx=(e.clientX-b.left)/b.width-.5
   state.ty=(e.clientY-b.top)/b.height-.5
  })
  frame.addEventListener('pointerleave',()=>{state.tx=state.ty=0})
  return state
 })
 function render(s){
  const {id,t,c}=s
  s.x+=(s.tx-s.x)*.12;s.y+=(s.ty-s.y)*.12
  c.setTransform(2,0,0,2,500,300)
  c.clearRect(-250,-150,500,300)
  const yaw=[-.32+.26*sin(t*.9),t*.26,t*.34+.58,-.31+.13*sin(t*.72)][id]+s.x*.65
  const pitch=[.18,.36,.39,.18][id]+s.y*.28+.047*sin(t)
  const lift=4*sin(t*1.55)
  function project([x,y,z]){
   const u=x*cos(yaw)+z*sin(yaw),v=z*cos(yaw)-x*sin(yaw)
   const depth=v*cos(pitch)-y*sin(pitch),k=620/(620-depth)
   return [u*k,(y*cos(pitch)+v*sin(pitch))*k+lift,depth,k]
  }
  function path(points,color,width=1,fill=null,close=false){
   c.beginPath()
   points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
   if(close)c.closePath()
   if(fill){c.fillStyle=fill;c.fill()}
   if(color){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  }
  function glow(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,color+'95');g.addColorStop(1,color+'00')
   c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function ball([x,y,z,k],size,color,light=false){
   const r=size*k
   if(light)glow(x,y,r*2.4,color)
   const g=c.createRadialGradient(x-r*.36,y-r*.43,0,x,y,r)
   ;[white,color,color,'#10253d','#010818',color].forEach((a,i)=>g.addColorStop([0,.18,.39,.79,.94,1][i],a))
   c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  const line=(pts,col,w)=>path(pts.map(project),col,w)
  function panel(x,y,z,w,h,d,face,edge=ice){
   const ring=Z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>project([x+w*i/2,y+h*j/2,Z]))
   const back=ring(z-d),front=ring(z)
   path(back,edge,1,'#082337',true)
   for(let i=0;i<4;i++){
    const j=(i+1)%4
    path([back[i],back[j],front[j],front[i]],edge,.8,['#407b9c','#0c3f60','#031321','#356689'][i],true)
   }
   const g=c.createLinearGradient(front[0][0],front[0][1],front[2][0],front[2][1])
   g.addColorStop(0,face);g.addColorStop(1,'#041323')
   path(front,edge,1.4,g,true)
  }
  c.lineCap='round';c.lineJoin='round'
  for(let i=0;i<68;i++){
   const x=sin(i*89+1)*241,y=cos(i*37)*143+4*sin(t+i)
   c.fillStyle=i%7?'#82dfff66':'#ff5b5299';c.fillRect(x,y,i%3?1:2,i%3?1:2)
  }
  for(let i=0;i<3;i++){
   c.beginPath();c.ellipse(0,114,90+i*32,12+i*5,0,0,tau)
   c.strokeStyle=['#73eaff91','#73eaff4f','#73eaff25'][i];c.lineWidth=1;c.stroke()
  }
  if(id===0){
   const bob=7*sin(t*1.55)
   line([[0,-65,0],[0,-98,0]],white,3)
   ball(project([0,-99,0]),7,red,true)
   panel(0,44,22,82,57,46,'#529bbb')
   for(const sign of [-1,1]){
    const y=43+sign*bob
    ball(project([sign*62,y,0]),17,ice)
    panel(sign*91,-29,12,18,45,31,'#224e76',red)
   }
   panel(0,-30,35,148,86,64,'#82c7ea')
   panel(0,-28,41,127,58,4,'#062333','#6599bc')
   for(const sign of [-1,1]){
    const x=sign*30,blink=Math.pow(Math.max(0,cos(t*1.8)),100)
    const [u,v]=project([x,-29,42]);glow(u,v,23,ice)
    line([[x,-37+blink*8,42],[x,-21-blink*8,42]],ice,9)
    line([[sign*13,38,24],[sign*21,45,24],[sign*13,52,24]],white,3)
   }
   line([[3,36,24],[-3,54,24]],red,3)
   const [x,y]=project([0,81,0]);glow(x,y,28,ice)
  }else if(id===1||id===2){
   const queue=[]
   const node=(p,r,color,lit)=>queue.push([p[2],()=>ball(p,r,color,lit)])
   function bond(a,b,color,w){
    queue.push([(a[2]+b[2])/2,()=>path([a,b],color,w)])
   }
   if(id===1){
    node(project([0,0,0]),31,red,true)
    for(let j=0;j<4;j++){
     const angle=j*PI/4
     function point(a){
      const x=115*cos(a),y=34*sin(a)
      return project([x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle),101*sin(a)])
     }
     const pos=t*(1.1+j*.14)+j*1.9
     for(let i=0;i<96;i++)bond(point(pos-i*tau/96),point(pos-(i+1)*tau/96),i<12?white:'#64dfff91',i<12?2.5:1.2)
     node(point(pos),7,ice,true)
    }
   }else{
    const lattice=range(27,i=>{
     const x=i%3-1,y=Math.floor(i/3)%3-1,z=Math.floor(i/9)-1
     return project([x*62,y*62+4*sin(t*2+x+z),z*62])
    })
    lattice.forEach((p,i)=>{
     for(const step of [1,3,9])if(Math.floor(i/step)%3<2)bond(p,lattice[i+step],'#80dfffaa',2.6)
     const hot=i===13||i%8===0
     node(p,i===13?14:10,hot?red:ice,hot)
    })
   }
   queue.sort((a,b)=>a[0]-b[0]).forEach(([,draw])=>draw())
  }else{
   panel(0,0,0,273,173,18,'#144263')
   line([[-136,-57,1],[136,-57,1]],ice,1)
   ;[red,'#ffd678',ice].forEach((color,i)=>ball(project([-119+i*15,-72,2]),4,color))
   for(let i=0;i<3;i++){
    const y=-28+i*39,q=Math.min(1,Math.max(0,((t+2.5)%4-i*.65)*3))
    line([[-78,y,2],[-15+i*9,y,2]],'#729fbc',5)
    if(q>0)line([[-115,y,2],[-108,y+7,2],[-108+15*q,y+7-18*q,2]],ice,4)
   }
   const z=39+6*sin(t*1.6)
   panel(91,22,z,116,85,9,'#15354f',red)
   for(const sign of [-1,1])line([[91+sign*22,7,z],[91+sign*36,22,z],[91+sign*22,37,z]],white,4)
   line([[98,2,z],[84,42,z]],red,4)
   const scan=-47+119*((t+2.5)%4)/4
   line([[-130,scan,3],[22,scan,3]],'#75e6ff88',1.5)
  }
 }
 let last=0,frame=0
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 function loop(now){
  if(now-last>=32){
   const dt=Math.min(.06,(now-last)/1000);last=now
   for(const s of scenes)if(s.active){s.t+=dt;render(s)}
  }
  frame=requestAnimationFrame(loop)
 }
 function schedule(){
  cancelAnimationFrame(frame)
  if(!paused&&!motion.matches&&!document.hidden&&scenes.some(s=>s.active))frame=requestAnimationFrame(loop)
 }
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)scenes.find(s=>s.node===entry.target).active=entry.isIntersecting
  schedule()
 })
 scenes.forEach(s=>{render(s);observer.observe(s.node)})
 document.addEventListener('visibilitychange',schedule)
 motion.addEventListener('change',schedule)
 $('pause').addEventListener('click',schedule)
})()
