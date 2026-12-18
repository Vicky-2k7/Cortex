const gate=document.querySelector('#gate'),sky=document.querySelector('#sky'),g=sky.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let frame,start,ready=false
const tau=Math.PI*2
function paint(t){
 if(!g||!gate.open)return
 const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,1.6)
 if(sky.width!==Math.round(w*d)||sky.height!==Math.round(h*d)){sky.width=Math.round(w*d);sky.height=Math.round(h*d)}
 const time=reduce.matches?5:(t-start)/1000
 const r=Math.min(w*.34,h*.205)*(1-.24*Math.exp(-time*1.6)),fade=Math.min(1,time+.1)
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.translate(w/2,h*.319);g.lineCap='round'
 function line(a,b,c,width=1){g.beginPath();g.moveTo(...a);g.lineTo(...b);g.strokeStyle=c;g.lineWidth=width;g.stroke()}
 for(let i=0;i<(w<650?110:340);i++){let a=i*23.4,k=(i*.618-time*.04+10000)%1,R=r+k*w*.75;line([Math.cos(a)*R,Math.sin(a)*R],[Math.cos(a)*(R+1+k*3),Math.sin(a)*(R+1+k*3)],i%4?'#86caff55':'#6cfff688')}
 for(let j of [-1,1])for(let i=-4;i<=4;i++){let y=i*r*.127,x=j*r*(1.22+.04*Math.abs(i)),end=x+j*r*(.2+Math.abs(i)*.089),Y=y*2.1
 line([x,y],[end,y],'#24789970');line([end,y],[end+j*Math.abs(Y-y),Y],'#24789970');line([end+j*Math.abs(Y-y),Y],[j*w,Y],'#24789970');let l=(i*.14+time*.26+10)%1;line([end+(x-end)*l,y],[end+(x-end)*l+j*4,y],'#81fff9',2)}
 g.globalAlpha=fade
 for(let j=0;j<8;j++){
 const rad=r*(.77+j*.052)
 g.save();g.rotate(time*(j%2?1:-1)*(.1+j*.013));g.strokeStyle=['#58fcff91','#337bb8','#37d7ed','#76f7ff66','#5396d8','#f6be72','#50d8ee66','#58a4c855'][j];g.lineWidth=j===2?3:1
 g.setLineDash(j%3===0?[1,4]:j%3===1?[rad*.34,rad*.07]:[rad*.67,rad*.51]);g.beginPath();g.arc(0,0,rad,0,tau);g.stroke();g.restore()}
 const nodes=[]
 for(let a=0;a<17;a++)for(let b=0;b<28;b++){
 let p=(a+.5)/17*Math.PI,q=b/28*tau+time*.32+a*.12,rr=r*(.63+.04*Math.sin(4*q+time+3*p))
 let x=rr*Math.sin(p)*Math.cos(q),y=rr*Math.cos(p),z=rr*Math.sin(p)*Math.sin(q)
 nodes.push([x*.92-y*.39,x*.39+y*.92,z/r])}
 nodes.forEach(([x,y,z],i)=>{for(let k of [i-28,i%28?i-1:i+27,i-27])if(nodes[k])line([x,y],nodes[k],z>0?'#45e6ff72':'#2b91ed45',.75);g.fillStyle=z>.18?'#afffff':'#48caff';g.beginPath();g.arc(x,y,1+z,0,tau);g.fill()})
 for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,.84*r,r*.2,time*.24+i*2.1,0,tau);g.strokeStyle='#7deaff99';g.stroke()}
 g.globalAlpha=1
 if(!reduce.matches&&gate.open)frame=requestAnimationFrame(paint)
}
function show(){cancelAnimationFrame(frame);gate.classList.remove('exit');gate.showModal();document.body.classList.add('intro');start=performance.now();paint(start)}
function enter(){if(!ready||gate.classList.contains('exit'))return;gate.classList.add('exit');document.body.classList.remove('intro');document.body.classList.add('arrival');setTimeout(()=>{gate.close();cancelAnimationFrame(frame);document.body.classList.remove('arrival')},reduce.matches?0:180)}
gate.oncancel=e=>{e.preventDefault();enter()}
for(let b of gate.querySelectorAll('button'))b.onclick=enter
document.querySelector('#replay').onclick=()=>{window.speechSynthesis?.cancel();show()}
show()
import('./app.js').then(()=>{ready=true;gate.querySelectorAll('button').forEach(b=>b.disabled=false);document.querySelector('#signal').textContent=location.hash==='#roadmap'?'Learning roadmap':document.querySelector('.active.page h1')?.textContent||'Learning environment';document.querySelector('#enter').focus()}).catch(e=>{document.querySelector('#signal').textContent='Could not open the lab. Reload to retry.';console.error(e)})
