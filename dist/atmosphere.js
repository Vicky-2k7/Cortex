const palette={hardware:'#68d7ff',software:'#8bb1ff',web:'#61ddd1',ai:'#c793ff',data:'#f5bb60',cloud:'#7da8ed',security:'#dc9b78',emerging:'#85edd2'}
export function sky(canvas,lesson){
 const c=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 const grid=['ram','cache','gpu'].includes(lesson.id)||lesson.domain==='data'
 const tokens=['llm','gpt','transformer','attention'].includes(lesson.id)
 const wires=lesson.domain==='ai'||lesson.domain==='web'
 let timer,visible=false
 function draw(){
 const w=canvas.width,h=canvas.height,t=performance.now()/1000
 c.clearRect(0,0,w,h);c.strokeStyle=c.fillStyle=palette[lesson.domain]||'#8ce0eb';c.lineWidth=.7
 const n=w<500?6:14
 for(let i=0;i<n;i++){
 const x=i%2?w-75-i*2:i*5,y=(i*157+65)%h,u=(t*.14+i*.31)%1
 if(tokens){c.font='11px monospace';c.fillText(['[the]','[sky]','[is]','[blue]'][i%4],x,y+u*35);continue}
 if(grid){for(let k=0;k<9;k++)c.strokeRect(x+k%3*14,y+Math.floor(k/3)*14,10,10);c.fillRect(x+Math.floor(u*9)%3*14,y+Math.floor(u*3)*14,10,10);continue}
 c.beginPath();c.moveTo(x,y);c.lineTo(x+32,y+(wires?18:0));c.lineTo(x+32,y+28);c.lineTo(x+72,y+28);c.stroke()
 c.fillRect(x+(u<.4?u*80:u<.6?32:32+(u-.6)*100)-2,y+(u<.4?(wires?u*45:0):u<.6?(wires?18:0)+(u-.4)*(wires?50:140):28)-2,4,4)
 }
 }
 function refresh(){
 clearInterval(timer)
 if(!visible||document.hidden||motion.matches){c.clearRect(0,0,canvas.width,canvas.height);return}
 canvas.width=Math.min(1500,innerWidth);canvas.height=Math.min(1000,innerHeight);draw();timer=setInterval(draw,innerWidth<640?160:85)
 }
 const observer=new IntersectionObserver(items=>{visible=items[0].isIntersecting;refresh()});observer.observe(canvas)
 window.addEventListener('resize',refresh);document.addEventListener('visibilitychange',refresh);motion.addEventListener('change',refresh)
 return ()=>{clearInterval(timer);observer.disconnect();window.removeEventListener('resize',refresh);document.removeEventListener('visibilitychange',refresh);motion.removeEventListener('change',refresh);canvas.remove()}
}
