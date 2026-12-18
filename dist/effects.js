export function effects(s,positions,t){
 const c=s.ctx,pr=v=>s.project(v),coords=positions.map(pr),m=s.model,a=coords[s.active]
 c.save()
 const wire=(i,j,color,phase)=>{
 const u=coords[i],v=coords[j];if(!u||!v||i===j||s.blocked&&j===m.parts.length-1)return
 const bend={x:(u.x+v.x)/2,y:Math.min(u.y,v.y)-32}
 c.strokeStyle=color;c.lineWidth=1.4+3*(s.strength||0);c.beginPath();c.moveTo(u.x,u.y);c.quadraticCurveTo(bend.x,bend.y,v.x,v.y);c.stroke()
 c.shadowColor=color;c.shadowBlur=10;c.fillStyle=color
 for(let k=0;k<4;k++){const f=s.reduced?.55:Math.max(0,phase-k*.023),g=1-f
 const x=g*g*u.x+2*f*g*bend.x+f*f*v.x,y=g*g*u.y+2*f*g*bend.y+f*f*v.y
 c.beginPath();c.arc(x,y,3.7-k*.8,0,7);c.fill()}c.shadowBlur=0
 }
 if(!s.noFlow)for(const [i,j] of s.wires||[])wire(i,j,s.tint||'#76fff4',s.phase||0)
 if(a){const light=c.createRadialGradient(a.x,a.y,2,a.x,a.y,75);light.addColorStop(0,s.fault!=null?'#ff673c66':'#53ffec40');light.addColorStop(1,'#00dbff00');c.fillStyle=light;c.fillRect(a.x-75,a.y-75,150,150)
 c.strokeStyle=s.fault!=null?'#ff805e':'#87fff5';c.lineWidth=1.6;c.beginPath();c.ellipse(a.x,a.y,32,16,0,0,7);c.stroke()
 if(s.activeScan){let y=a.y+36*(s.phase-.5);s.drawLine({x:a.x-36,y},{x:a.x+36,y},'#a2ffff',2,.8)}
 }
 if(m.mode==='laptop'&&Math.cos(s.yaw)>0&&s.pitch>=0&&s.view==='Solid'&&s.explode<.15){
 let [x,y,z]=positions[1];const point=(u,v)=>pr([x+u,y+v,z+.3])
 const panel=(u,v,w,h,color)=>{c.fillStyle=color;c.beginPath();for(let p of [point(u,v),point(u+w,v),point(u+w,v+h),point(u,v+h)])c.lineTo(p.x,p.y);c.closePath();c.fill()}
 const A=point(-4.2,5.565),B=point(4.2,5.565),D=point(-4.2,.315)
 const grad=c.createLinearGradient(A.x,A.y,B.x,D.y)
 grad.addColorStop(0,'#06111f');grad.addColorStop(.48,s.ready?'#136b97':'#142e43');grad.addColorStop(1,'#050b16')
 panel(-4.2,.315,8.4,5.25,grad)
 c.save();c.clip()
 for(let j=0;j<34;j++){c.beginPath();for(let i=0;i<=80;i++){const u=i/9-4.4,v=2.3+Math.sin(u*.84+j*.039)*(.77+j*.013)+j*.047;const p=point(u,v);c.lineTo(p.x,p.y)}c.strokeStyle=s.ready?'#8dfaff80':'#63b6ea34';c.lineWidth=.85;c.stroke()}
 c.restore()
 const dot=(u,v,r,col)=>{let t=point(u,v);c.fillStyle=col;c.beginPath();c.arc(t.x,t.y,t.k*r,0,7);c.fill()}
 dot(0,5.65,.057,'#020711');dot(0,5.65,.024,'#87a7c4')
 if(s.ready){dot(0,3.18,.54,'#082033');dot(0,3.32,.145,'#cdeefa');panel(-.25,2.91,.5,.16,'#cdeefa');panel(-.95,2.03,1.9,.48,'#103957')
 let q=point(0,2.2);c.fillStyle='#e2ffff';c.font='600 '+q.k*.25+'px system-ui';c.textAlign='center';c.fillText('Sign in',q.x,q.y)}
 }
 c.restore()
}
