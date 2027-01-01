import {Vector3,Group,MathUtils,QuadraticBezierCurve3} from 'three'
import points from './land.json'
const canvas=document.querySelector('#atlas')
if(canvas){
 const ctx=canvas.getContext('2d')
 if(ctx)draw(ctx)
}
function draw(c){
 const globe=new Group(),rad=MathUtils.degToRad
 function point(x,y){
   const a=rad(x-77),b=rad(y)
   return new Vector3(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
 }
 const land=points.map(p=>point(...p))
 const curves=[]
 for(let lon=-180;lon<180;lon+=20)curves.push(Array.from({length:91},(_,i)=>point(lon,i*2-90)))
 for(let lat=-80;lat<=80;lat+=20)curves.push(Array.from({length:181},(_,i)=>point(i*2-180,lat)))
 const base=point(72.88,19.08),routes=[[0,51],[139,36],[103,1],[151,-34],[18,-34],[55,25],[12,42]].map(p=>{
   const end=point(...p),mid=end.clone().add(base).normalize().multiplyScalar(1.14+end.distanceTo(base)*.48)
   return new QuadraticBezierCurve3(base,mid,end).getPoints(95)
 })
 const move=new Vector3()
 const transform=p=>move.copy(p).applyMatrix4(globe.matrixWorld)
 function dot(x,y,r){c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)}
 function line(curve){
   let prev=false
   for(const p of curve){
     const {x,y,z}=transform(p)
     if(z<0&&x*x+y*y<1){prev=false;continue}
     if(prev)c.lineTo(x,y);else c.moveTo(x,y)
     prev=true
   }
 }
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let seen=false,frame=0,clock=0,old=0,offset=0
 function paint(t){
   const w=canvas.width
   c.setTransform(w*.355,0,0,-w*.355,w*.5,canvas.height*.53)
   c.clearRect(-2,-2,4,4)
   globe.rotation.set(.31,Math.sin(t*.19)*.27+offset,-.19,'ZXY')
   globe.updateMatrixWorld()
   c.beginPath();dot(0,0,1);c.fillStyle='#e2e5e4';c.fill();c.strokeStyle='#354450';c.lineWidth=.003;c.stroke()
   c.beginPath();curves.forEach(line);c.lineWidth=.0016;c.strokeStyle='#99a5a9';c.stroke()
   c.fillStyle='#1c303c';c.beginPath()
   for(const p of land){
     const {x,y,z}=transform(p)
     if(z>0)dot(x,y,.004+z*.005)
   }
   c.fill()
   c.strokeStyle='#b57400';c.lineWidth=.004;c.beginPath();routes.forEach(line);c.stroke()
   function mark(p,r){
      const {x,y,z}=transform(p)
      if(z<0&&x*x+y*y<1)return
      c.beginPath();dot(x,y,r);c.fillStyle='#ffb81c';c.fill();c.strokeStyle='#17212b';c.lineWidth=.004;c.stroke()
   }
   routes.forEach((a,i)=>{mark(a.at(-1),.016);mark(a[Math.floor((t*.18+i*.31)%1*95)],.013)})
   mark(base,.029)
   const {x,y}=transform(base)
   c.save();c.translate(x+.04,y-.02);c.scale(1,-1);c.fillStyle='#17212b';c.fillRect(0,0,.33,.096);c.fillStyle='#f5f4ec';c.font='600 .062px sans-serif';c.fillText('MUMBAI',.034,.071);c.restore()
 }
 function tick(ms){
   if(!seen||document.hidden||still.matches)return
   if(ms-old>=40){clock+=Math.min(.08,(ms-old)/1000);old=ms;paint(clock)}
   frame=requestAnimationFrame(tick)
 }
 function start(){cancelAnimationFrame(frame);if(still.matches){offset=0;paint(0)}else tick(performance.now())}
 new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;start()}).observe(canvas)
 canvas.addEventListener('pointermove',e=>{if(!still.matches&&e.pointerType==='mouse')offset=(e.offsetX/canvas.clientWidth-.5)*.38})
 still.addEventListener('change',start);document.addEventListener('visibilitychange',start)
 paint(0);canvas.parentElement.classList.add('drawn')
}
