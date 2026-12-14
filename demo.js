import {tr,stageText} from './i18n.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const $=id=>document.getElementById(id)
const quarter=Math.PI/2
const stages=[
 ['Driving','The green line shows the sensor’s direction. Both sides turn forward at the same speed.'],
 ['Obstacle detected','The gap reached 25 cm. The controller stops both sides before the bumper reaches the block.'],
 ['Scanning left','The servo points the sensor left. The controller stores the reading once the head settles.'],
 ['Scanning right','Now the servo looks right. Which direction would you choose?'],
 ['Turning','']
]
export function createDemo({scene,cam,controls,groups,shade,reset,origins}){
 const course=new T.Group(),rover=new T.Group(),head=new T.Group()
 scene.add(course,rover)
 course.visible=false
 rover.add(...groups,shade)
 head.position.set(0,0,1.79)
 rover.add(head)
 head.add(groups[1])
 const obstacles=[]
 function block(x,z,w,d,h,color,solid=true){
  const m=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,.12),new T.MeshStandardMaterial({color}))
  m.position.set(x,h/2-.04,z)
  course.add(m)
  if(solid)obstacles.push(new T.Box3().setFromObject(m))
  return m
 }
 block(0,0,33,33,.32,0xdee5e4,false).position.y=-.21
 const grid=new T.GridHelper(32,32,0xb0bfbe,0xc7d1d0)
 grid.position.y=-.035
 course.add(grid)
 for(const s of [-1,1]){
  block(16.25*s,0,.5,33,4,0x455467)
  block(0,16.25*s,32,.5,4,0x455467)
  for(const [x,z,w,d] of [[-8*s,14*s,5,2],[14*s,8*s,2,5]]){
   block(x,z,w,d,4.2,0x177f8a)
   block(x,z,w+.02,d+.02,.25,0xffcb53,false).position.y=3.65
  }
 }
 block(0,0,6,6,4,0x177f8a)
 const ink=new T.MeshBasicMaterial()
 const line=new T.Mesh(new T.CylinderGeometry(.065,.065,1,10),ink)
 line.rotation.x=quarter
 const dot=new T.Mesh(new T.SphereGeometry(.19),ink)
 head.add(line,dot)
 const wheels=groups[6].children.map(g=>{
  const axle=new T.Group()
  axle.add(...g.children.filter(m=>m.material.emissive))
  g.add(axle)
  return axle
 })
 let active=false,paused=false,stepping=false,stage,t,left,right,turn,startYaw
 const ray=new T.Ray(),hit=new T.Vector3(),delta=new T.Vector3()
 // Ten illustrative centimetres per scene unit. Read from the front of the head.
 function measure(){
  const angle=rover.rotation.y+head.rotation.y
  ray.direction.set(Math.sin(angle),0,Math.cos(angle))
  ray.origin.copy(head.position).applyAxisAngle(T.Object3D.DEFAULT_UP,rover.rotation.y).add(rover.position)
  ray.origin.y=3.56
  ray.origin.addScaledVector(ray.direction,.71)
  let distance=Infinity
  for(const box of obstacles)if(ray.intersectBox(box,hit))distance=Math.min(distance,hit.distanceTo(ray.origin))
  return distance
 }
 function pause(value){
  paused=value
  $('pause').textContent=value?tr('Resume','Reprendre','متابعة'):tr('Pause','Pause','إيقاف مؤقت')
 }
 const cm=n=>n==null?'—':Math.round(n*10)+tr(' cm',' cm',' سم')
 function enter(next){
  stage=next;t=0
  if(!stage)left=right=null
  if(stage===4){
   turn=left>right?1:-1
   startYaw=rover.rotation.y
  }
  renderStage()
  if(stepping){pause(true);stepping=false}
 }
 function renderStage(){
  const [phase,reason]=stageText(stage,stages[stage])
  $('phase').textContent=phase+(stage===4?(turn>0?tr(' left',' à gauche',' يسارًا'):tr(' right',' à droite',' يمينًا')):'')
  $('reason').textContent=stage===4?
   tr(`Left measured ${cm(left)} and right measured ${cm(right)}. The wheels on opposite sides spin in opposite directions for a 90° pivot.`,
   `À gauche, ${cm(left)}. À droite, ${cm(right)}. Les roues des deux côtés tournent en sens opposés pour pivoter de 90°.`,
   `المسافة يسارًا ${cm(left)} ويمينًا ${cm(right)}. تدور عجلات الجانبين في اتجاهين متعاكسين ليدور الروبوت 90 درجة.`):reason
  $('left').textContent=cm(left);$('right').textContent=cm(right)
  document.querySelectorAll('#lesson li').forEach((li,i)=>li.classList.toggle('current',i===stage))
 }
 function frame(){
  controls.target.copy(rover.position);controls.target.y=1
  cam.position.set(6,10,8).setLength(Math.max(26,21/cam.aspect)).add(controls.target)
  controls.update()
 }
 function restart(){
  const sign=$('mirror').checked?-1:1
  if(sign!==course.scale.x){
   course.scale.x=sign
   for(const box of obstacles){
    const oldMin=box.min.x
    box.min.x=-box.max.x
    box.max.x=-oldMin
   }
  }
  rover.position.set(-8*sign,0,-8);rover.rotation.y=head.rotation.y=0
  wheels.forEach(w=>w.rotation.x=0)
  stepping=false;pause(false);enter(0);frame()
 }
 $('demo').onclick=()=>{
  active=!active;head.position.z=active?1.79:0
  document.body.classList.toggle('demo',active)
  renderButton()
  course.visible=line.visible=dot.visible=active
  controls.maxDistance=active?100:32
  controls.maxPolarAngle=active?1.42:Math.PI
  reset()
  if(active){
   groups.forEach((g,i)=>{
    g.position.set(0,0,i===1?-1.79:0)
    g.children.forEach((m,j)=>m.position.x=origins[i][j])
   })
   shade.material.opacity=1
   restart()
  }else{
   rover.position.setScalar(0);rover.rotation.y=head.rotation.y=0
   wheels.forEach(w=>w.rotation.x=0)
  }
 }
 // Keep the sensor pivot at the origin in inspection mode.
 head.position.z=0
 line.visible=dot.visible=false
 $('pause').onclick=()=>{stepping=false;pause(!paused)}
 $('step').onclick=()=>{stepping=true;pause(false)}
 $('restart').onclick=restart
 $('mirror').onchange=restart
 function tick(dt){
  if(paused)dt=0
  t+=dt
  let travel=0,yaw=0
  const smooth=duration=>.5-.5*Math.cos(Math.PI*Math.min(1,t/duration))
  if(stage===0){
   const gap=measure()
   travel=Math.min(3.8*dt,Math.max(0,gap-2.5))
   delta.copy(ray.direction).multiplyScalar(travel)
   rover.position.add(delta);cam.position.add(delta);controls.target.add(delta)
   if(gap-travel<=2.500001)enter(1)
  }else if(stage===1){
   if(t>=1.2)enter(2)
  }else if(stage===2){
   head.rotation.y=quarter*smooth(.75)
   if(t>=1.4){left=measure();enter(3)}
  }else if(stage===3){
   head.rotation.y=quarter*(1-2*smooth(1.15))
   if(t>=1.85){right=measure();enter(4)}
  }else{
   head.rotation.y=quarter*(smooth(.55)-1)
   const target=startYaw+turn*quarter*(t<.65?0:.5-.5*Math.cos(Math.PI*Math.min(1,(t-.65)/1.4)))
   yaw=target-rover.rotation.y;rover.rotation.y=target
   if(t>=2.3)enter(0)
  }
  for(const w of wheels)w.rotation.x+=(travel-yaw*w.parent.position.x)/.94
  const gap=measure()
  ink.color.set(gap<=2.50001?0xff3720:0x00ad78)
  line.scale.y=gap;line.position.set(0,3.56,.71+gap/2)
  dot.position.set(0,3.56,.71+gap)
  $('range').textContent=cm(gap)
  $('bar').value=gap*10
 }
 function renderButton(){
  $('demo').textContent=active?tr('Exit demo','Quitter la démo','إنهاء التجربة'):tr('▶ Watch demo','▶ Voir la démo','◀ عرض التجربة')
 }
 function translate(){
  renderButton()
  pause(paused)
  if(active){renderStage();$('range').textContent=cm(measure())}
 }
 return {translate,get active(){return active},tick,frame}
}


