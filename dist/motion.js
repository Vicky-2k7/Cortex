export function drag(yaw,pitch,dx,dy){
 return [yaw-dx*.008,Math.max(-1.44,Math.min(1.44,pitch+dy*.008))]
}
export function bindCamera(s){
 const c=s.canvas, points=new Map()
 let moved=false, vx=0,vy=0,last=0
 const distance=()=>Math.hypot(...['clientX','clientY'].map(k=>{let [a,b]=points.values();return a[k]-b[k]}))
 s.aim=1;s.center=[0,0,0];s.target=[0,0,0]
 s.home=()=>{s.target=[0,0,0];s.aim=1;vx=vy=0}
 s.focusAt=(p,z=1.45)=>{s.target=p.slice();s.aim=z;vx=vy=0}
 s.motion=dt=>{
 const f=s.reduced?1:1-Math.exp(-dt*9)
 if(!points.size&&!s.reduced){[s.yaw,s.pitch]=drag(s.yaw,s.pitch,vx*dt,vy*dt);vx*=Math.exp(-7*dt);vy*=Math.exp(-7*dt)}
 s.zoom+=(s.aim-s.zoom)*f;s.center=s.center.map((x,i)=>x+(s.target[i]-x)*f)
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);points.set(e.pointerId,e);moved=points.size>1;vx=vy=0;s.orbit=false;s.manual?.()}
 c.onpointermove=e=>{
 const old=points.get(e.pointerId);if(!old)return
 const dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
 if(!moved&&Math.hypot(dx,dy)<3)return
 moved=true
 if(points.size===2){const before=distance();points.set(e.pointerId,e);if(before)s.setZoom(s.aim*distance()/before);return}
 points.set(e.pointerId,e);[s.yaw,s.pitch]=drag(s.yaw,s.pitch,dx,dy)
 let dt=Math.max(12,e.timeStamp-old.timeStamp);vx=Math.max(-700,Math.min(700,dx*700/dt));vy=Math.max(-700,Math.min(700,dy*700/dt));last=e.timeStamp
 }
 c.onpointercancel=e=>{points.delete(e.pointerId);vx=vy=0}
 c.onpointerup=e=>{points.delete(e.pointerId);if(e.timeStamp-last>90)vx=vy=0;if(moved)return
 const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
 const hit=s.hit.find(h=>h.p.power&&Math.hypot(x-h.x,y-h.y)<19)||s.hit.find(h=>h.p.label&&Math.hypot(x-h.x,y-h.y)<h.r)
 if(hit)s.onSelect(hit.p);else if(s.model.mode==='laptop'&&!s.expTarget)s.toggleExplosion()
 }
 c.onwheel=e=>{e.preventDefault();s.setZoom(s.aim*Math.exp(-e.deltaY*.001))};
}
export class Clock{
 constructor(change){this.change=change;this.rate=1}
 load(n,i=0){this.n=n;this.seek(i)}
 seek(i,run=false){this.i=Math.min(this.n-1,Math.max(0,i));this.phase=0;this.run=run;this.change(this)}
 advance(seconds){if(!this.run)return;this.phase+=seconds*this.rate/5;if(this.phase>=1){if(this.i+1<this.n)this.seek(this.i+1,true);else{this.phase=1;this.run=false;this.change(this)}}}
}
