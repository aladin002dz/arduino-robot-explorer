import {initLanguage,tr,partText} from './i18n.js'
import {createDemo} from './demo.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {createIcons,Box,CircleHelp,Maximize,Plus,Minus,RotateCcw,Layers,ScanLine,Orbit,Cpu,Radio,Rotate3d,CircuitBoard,BatteryFull,Settings,Disc3,Eye,EyeOff} from 'lucide'
import '@fontsource-variable/manrope'
import './style.css'
const $=id=>document.getElementById(id)
const data=[
['cpu','Arduino Uno','The Uno runs the rover’s program. It reads distance measurements and tells the motor driver when to move, stop or turn.',0,1.95,-.6],
['radio','Ultrasonic sensor','The HC-SR04 sends a pulse and listens for its echo. Divide the round-trip time by two before multiplying by the speed of sound.',0,1.6,1.4],
['rotate-3d','Servo motor','A small servo turns the distance sensor to scan left and right while the wheels stay still.',0,.4,1],
['circuit-board','Motor driver','The dual H-bridge switches motor power. Each channel controls one side so the rover can steer by varying the two speeds.',0,.8,-3.2],
['battery-full','Battery pack','Two cells supply energy. The electronics need a regulated supply and a common ground with the driver.',0,0,4.65],
['settings','Gear motors','Four gearboxes reduce shaft speed and increase torque at the wheels. The motors on each side work together.',.85,-.55,0],
['disc-3','Wheels','Rubber treads grip the floor. Driving opposite sides in reverse directions lets the rover pivot in place.',2,-.6,0],
['layers','Chassis','Two decks hold the electronics above the drivetrain. Try X-ray to see the battery between them.',0,0,0]]
const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,.1,.1,100),r=new T.WebGLRenderer({antialias:true,alpha:true})
const view=$('view')
view.append(r.domElement)
r.setPixelRatio(Math.min(devicePixelRatio,2))
const controls=new OrbitControls(cam,r.domElement)
controls.enablePan=false
controls.enableDamping=true
controls.minDistance=4
controls.maxDistance=32
scene.add(new T.HemisphereLight(0xfffaff,0xc3c7d2,1.85))
for(const [x,y,z,i] of [[4,8,3,2],[-5,3,-4,2.4]]){
 const l=new T.DirectionalLight(0xfff8eb,i);l.position.set(x,y,z);scene.add(l)
}
const groups=data.map(()=>{const g=new T.Group();scene.add(g);return g})
const orange=0xff6505,black=0x202328,rubber=0x14161a,silver=0xbfc6ce,white=0xeeeeea,blue=0x008498,gold=0xffb828
const P=Math.PI/2
let part=7,parent=groups[7]
function mesh(geo,c,x,y,z){
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,metalness:c===silver?.55:.09,roughness:.48}))
 m.position.set(x,y,z);parent.add(m);m.userData.part=part;return m
}
function box(c,x,y,z,w,h,d,b=.025){return mesh(new RoundedBoxGeometry(w,h,d,2,b),c,x,y,z)}
function cyl(c,x,y,z,a,h,axis='y'){
 const m=mesh(new T.CylinderGeometry(a,a,h,48),c,x,y,z)
 if(axis==='x')m.rotation.z=P
 if(axis==='z')m.rotation.x=P
 return m
}
function use(i){part=i;parent=groups[i]}
const sides=[-1,1]
for(const y of [.91,1.88]){
 box(orange,0,y,0,3.48,.21,5.25,.1)
 box(black,0,y-.12,0,3.32,.06,5.1)
}
for(const s of sides)for(const t of sides){
 cyl(silver,s*1.49,1.43,t*2.3,.093,.94)
 cyl(black,s*1.49,2,t*2.3,.115,.04)
 cyl(silver,s*1.49,2.03,t*2.3,.074,.04)
 box(black,s*.98,1.86,t*2.63,.57,.14,.07)
 box(white,s*.98,1.86,t*2.67,.43,.095,.04)
 use(5)
 parent=new T.Group();parent.position.set(s*1.15,.85,t*1.54);groups[5].add(parent)
 box(gold,0,0,0,1,.62,.72,.09)
 cyl(silver,-s*.73,0,0,.27,.54,'x')
 cyl(black,s*.6,0,0,.15,.45,'x')
 use(6)
 parent=new T.Group();parent.position.set(s*2.14,.94,t*1.54);groups[6].add(parent)
 cyl(rubber,0,0,0,.88,.81,'x')
 for(let j=0;j<32;j++){
 const a=j*P/8
 for(const k of sides){
 const m=box(black,k*.205,.875*Math.cos(a),.875*Math.sin(a),.41,.12,.134,.028)
 m.rotation.x=a;m.rotateY(k*.23)
 }}
 for(const k of sides){
 cyl(black,k*.404,0,0,.73,.05,'x')
 cyl(orange,k*.43,0,0,.61,.055,'x')
 cyl(black,k*.462,0,0,.47,.025,'x')
 for(let j=0;j<6;j++){
 const a=j*Math.PI/3
 box(orange,k*.48,.32*Math.cos(a),.32*Math.sin(a),.08,.39,.14).rotation.x=a
 }
 cyl(orange,k*.5,0,0,.235,.11,'x')
 cyl(silver,k*.57,0,0,.126,.08,'x')
 cyl(black,k*.616,0,0,.056,.02,'x')
 }
 use(7)
}
use(4)
box(black,0,1.13,0,1.72,.22,3.52)
for(const s of sides){
 cyl(0x385aa9,s*.41,1.47,0,.34,3.21,'z')
 cyl(silver,s*.41,1.47,s*1.61,.2,.095,'z')
}
use(0)
box(blue,0,2.13,-.15,2.85,.12,2.27,.05)
for(const s of sides){
 for(let i=0;i<17;i++){
 const x=-.97+i*.134
 box(black,x,2.32,-.15+s*.97,.128,.26,.15,.01)
 box(gold,x,2.451,-.15+s*.97,.057,.01,.06)
 }
 for(const t of sides)cyl(silver,t*1.28,2.18,-.15+s*.8,.07,.08)
}
box(silver,-1.24,2.4,.27,.68,.44,.57)
box(black,-1.59,2.4,.27,.02,.29,.4)
box(black,.36,2.3,.32,1.53,.21,.37)
for(let i=0;i<14;i++)for(const s of sides)box(silver,-.33+i*.105,2.25,.32+s*.22,.052,.12,.106)
cyl(black,-1.2,2.35,-.66,.2,.71,'x')
for(let j=0;j<2;j++)cyl(silver,-.77+j*.29,2.33,-.46,.118,.3)
box(black,.57,2.26,-.45,.43,.14,.38)
box(0x80ff36,1.04,2.26,-.5,.13,.09,.08).material.emissive.set(0x57ff11)
use(3)
box(0xb52b22,0,2.09,-1.96,1.94,.12,1.04)
for(let j=0;j<10;j++)box(black,-.48+j*.105,2.44,-2,.065,.6,.64)
for(const s of sides)box(0x1675bb,s*.77,2.3,-1.98,.36,.33,.68)
use(2)
box(0x16509d,0,2.37,1.79,1.03,.76,.6,.07)
box(black,0,2.69,1.79,1.4,.09,.7)
cyl(white,0,2.83,1.79,.32,.24)
use(1)
box(orange,0,3,1.84,2.29,.16,.94,.07)
box(black,0,3.55,1.68,2.24,1.09,.35,.15)
box(blue,0,3.56,1.88,2.23,1.04,.08)
for(const s of sides){
 for(const [c,z,a,h] of [[silver,2.14,.444,.48],[black,2.385,.38,.02],[0x34383c,2.402,.324,.018]] )cyl(c,s*.59,3.56,z,a,h,'z')
 for(let j=-6;j<=6;j++)box(black,s*.59+j*.045,3.56,2.414,.016,2*Math.sqrt(.1-(j*.045)**2),.01)
 for(const t of sides)cyl(silver,s*1.016,3.56+t*.417,1.94,.047,.04,'z')
}
const canvas=document.createElement('canvas');canvas.width=canvas.height=128
const ctx=canvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
grad.addColorStop(0,'#20180799');grad.addColorStop(.57,'#20180755');grad.addColorStop(1,'#20180700')
ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
function shadow(parent,w,d){
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}))
 m.rotation.x=-P;parent.add(m);return m
}
const shade=shadow(scene,8,9)
for(const g of groups[6].children)shadow(g,1.96,2.6).position.y=-.94
let selected=-1,expanded=false,xray=false,amount=0,base
function update(){
 $('list').innerHTML=data.map(([icon,enName,enDesc],i)=>{ const [name,desc]=partText(i,enName,enDesc); return `<div class="part ${selected===i?'active':''}"><div class="row"><button aria-expanded="${selected===i}"><i data-lucide="${icon}"></i>${name}</button><button title="${groups[i].visible?tr('Hide','Masquer','إخفاء'):tr('Show','Afficher','إظهار')} ${name}"><i data-lucide="${groups[i].visible?'eye':'eye-off'}"></i></button></div>${selected===i?'<p>'+desc+'</p>':''}</div>`}).join('')
 createIcons({icons:{Box,CircleHelp,Maximize,Plus,Minus,RotateCcw,Layers,ScanLine,Orbit,Cpu,Radio,Rotate3d,CircuitBoard,BatteryFull,Settings,Disc3,Eye,EyeOff}})
 document.querySelectorAll('.row').forEach((row,i)=>{
 row.firstChild.onclick=()=>select(i)
 row.lastChild.onclick=()=>{groups[i].visible=!groups[i].visible;if(selected===i)selected=-1;update()}
 })
 groups.forEach((g,i)=>g.traverse(m=>{
 if(!m.material?.emissive)return
 const mat=m.material
 mat.emissive.set(selected===i?0x562000:mat.color.getHex()===0x80ff36?0x57ff11:0)
 mat.transparent=xray&&i===7;mat.opacity=mat.transparent?.19:1;mat.depthWrite=!mat.transparent
 }))
 for(const [id,val] of [['xray',xray],['explode',expanded],['spin',controls.autoRotate]]){
 $(id).classList.toggle('on',val);$(id).setAttribute('aria-pressed',val)
 }
}
function select(i){selected=selected===i?-1:i;groups[i].visible=true;update()}
const ray=new T.Raycaster()
let start
r.domElement.onpointerdown=e=>start=[e.clientX,e.clientY]
r.domElement.onpointerup=e=>{
 if(demo.active||!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
 const b=view.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam)
 const hit=ray.intersectObjects(groups.filter((g,i)=>g.visible&&!(xray&&i===7))).find(h=>h.object.userData.part!==undefined)
 if(hit){select(hit.object.userData.part);document.querySelector(".active")?.scrollIntoView({block:"nearest",behavior:"smooth"})}
 else{selected=-1;update()}
}
function zoom(f){cam.position.sub(controls.target).multiplyScalar(f).add(controls.target)}
function resize(){
 const w=view.clientWidth,h=view.clientHeight
 r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()
 const next=Math.max(15.6,13.6/cam.aspect)
 if(demo.active)demo.frame();else if(base)zoom(next/base)
 base=next
}
function reset(){
 expanded=xray=controls.autoRotate=false;amount=0;selected=-1
 groups.forEach(g=>g.visible=true)
 controls.target.set(0,1.62,0)
 cam.position.set(6,4.4,9).setLength(base).add(controls.target)
 controls.update();update()
}
const demo=createDemo({scene,cam,controls,groups,shade,reset,origins:groups.map(g=>g.children.map(m=>m.position.x))})
initLanguage(()=>{update();demo.translate()})
demo.translate()
new ResizeObserver(resize).observe(view)
resize();reset()
$('home').onclick=()=>demo.active?demo.frame():reset
$('plus').onclick=()=>zoom(.82)
$('minus').onclick=()=>zoom(1.22)
$('spin').onclick=()=>{controls.autoRotate=!controls.autoRotate;update()}
$('explode').onclick=()=>{expanded=!expanded;update()}
$('xray').onclick=()=>{xray=!xray;update()}
$('help').onclick=()=>document.querySelector('dialog').showModal()
$('close').onclick=()=>document.querySelector('dialog').close()
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
const origins=groups.map(g=>g.children.map(m=>m.position.x))
let last=0
r.setAnimationLoop(time=>{
 const dt=Math.min((time-last)/1000,.1);last=time
 if(demo.active){demo.tick(dt);controls.update(dt);r.render(scene,cam);return}
 const prev=amount
 amount+=(Number(expanded)-amount)*(1-Math.exp(-6*dt))
 zoom((1+.52*amount)/(1+.52*prev))
 groups.forEach((g,i)=>{
 const [,,,x,y,z]=data[i]
 g.position.set(0,y*amount,z*amount)
 if(i===3)g.position.x=2*amount;if(x)g.children.forEach((m,j)=>m.position.x=origins[i][j]+Math.sign(origins[i][j])*x*amount)
 })
 shade.material.opacity=1-amount
 controls.update(dt);r.render(scene,cam)
})





