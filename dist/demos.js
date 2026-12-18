const el=(p,t,s='',fn)=>{const b=document.createElement(t);b.textContent=s;if(fn)b.onclick=fn;p.append(b);return b}
function range(p,label,min,max,v,fn){
 const wrap=el(p,'label',label),x=el(wrap,'input');Object.assign(x,{type:'range',min,max,value:v});x.oninput=()=>fn(+x.value);return x
}
export function weather(city,fail){
 const data={hyderabad:30,delhi:26,mumbai:29}
 const temp=data[city.trim().toLowerCase()]
 if(fail==='Offline')return [0,'Connection lost',2]
 if(fail==='Unavailable')return [503,'Service unavailable',3]
 if(fail==='Rate limit')return [429,'Try again later',4]
 if(!city.trim())return [400,'Enter a city',4]
 if(typeof temp!=='number')return [404,'City outside the sample',5]
 return [200,{city:city.trim(),temperature:temp,unit:'°C'},9]
}
export function stream(state,speed,quality){
 const rate=quality|| (speed>=7?6:speed>=3?2:1)
 let buffer=Math.min(21,state.buffer+speed/rate),play=state.play?buffer>=1:buffer>=2
 if(play)buffer--
 return {buffer:Math.min(buffer,20),play,rate,time:state.time+(play?1:0)}
}
export const pets=[
 ['cat','10001/11011/11111/10101/01110'],['dog','01110/11111/10101/10001/11011'],
 ['cat','10001/11011/10101/11111/00100'],['dog','01110/01110/10101/11011/11111'],
 ['cat','10001/11011/11111/10101/00100'],['dog','00100/01110/11111/10101/11111']]
function features([,grid]){
 const a=grid.split('/'),count=s=>s.replaceAll('0','').length/10
 return [count(a[0]+a[1]),count(a[3]+a[4]),1]
}
export function score(p,w){return 1/(1+Math.exp(-features(p).reduce((s,x,i)=>s+x*w[i],0)))}
export function fit(w){
 const g=[0,0,0];let loss=0
 for(const p of pets.slice(0,4)){
 const y=Number(p[0]==='dog'),q=score(p,w);loss-=Math.log(Math.max(1e-12,y?q:1-q))/4
 features(p).forEach((x,k)=>g[k]+=x*(q-y)/4)
 }
 return {loss,weights:w.map((v,k)=>v-2*g[k])}
}
export function demo(id,box,go,state){
 const panel=el(box,'section');panel.className='prototype '+id
 const text=()=>el(panel,'output')
 const action=(t,f)=>el(panel,'button',t,f)
 const pre=()=>el(panel,'pre')
 if(id==='api'){
 el(panel,'small','WEATHER   /   SIMULATED DATA')
 const form=el(panel,'form'),city=el(form,'input');city.value='Hyderabad';city.maxLength=48;city.setAttribute('aria-label','City')
 el(form,'button','Search Weather')
 const mode=el(panel,'select');mode.setAttribute('aria-label','Service condition')
 for(const option of ['Normal','Offline','Unavailable','Rate limit'])el(mode,'option',option)
 const status=text(),wire=pre()
 let query=city.value,result=weather(query,'Normal')
 function draw(i){
 const [code,body,end]=result
 status.textContent=i<end?'Looking up '+query+'…':code===200?body.city+'  ·  '+body.temperature+' °C':body
 wire.textContent=(i===0?'City input · '+query:'GET /weather?city='+encodeURIComponent(query)+' HTTP/1.1\nHost: weather.example\nAccept: application/json')+(i>=end||code===200&&i>=6?'\n\n'+(code?'HTTP '+code+'\n'+JSON.stringify(code===200?body:{error:body}):'No HTTP response'):'')
 }
 function send(e){e?.preventDefault();query=city.value.trim();result=weather(query,mode.value);go(0,true,result[2])}
 form.onsubmit=send;mode.onchange=send
 return {draw,limit:()=>result[2]}
 }
 if(id==='video'){
 let x={buffer:3,play:true,time:0},speed=8,manual=0
 const title=text();range(panel,'Network speed · Mbps',0,16,speed,v=>{speed=v;render()})
 const menu=el(panel,'select');menu.setAttribute('aria-label','Playback quality')
 ;['Adaptive','Low · 1 Mbps','Medium · 2 Mbps','High · 6 Mbps'].forEach((s,i)=>el(menu,'option',s).value=[0,1,2,6][i]);menu.onchange=()=>{manual=+menu.value;render()}
 const bar=el(panel,'meter');bar.max=20;bar.setAttribute('aria-label','Buffered seconds')
 const info=text()
 function render(){title.textContent=speed+' Mbps · '+(x.play?'Playing':'Buffering')+' · '+x.time+' s played';bar.value=x.buffer;info.textContent=x.buffer.toFixed(1)+' s buffered · '+(x.rate||'—')+' Mbps last segment'}
 const tick=()=>{x=stream(x,speed,manual);render()}
 let timer
 const play=action('Start stream',()=>{if(timer){clearInterval(timer);timer=null}else timer=setInterval(tick,1000);play.textContent=timer?'Pause stream':'Resume stream'})
 action('Advance 5 seconds',()=>{for(let i=0;i<5;i++)tick()});render()
 return {stop:()=>clearInterval(timer)}
 }
 if(id==='iot'){
 let moisture=27,online=true
 const gauge=text(),scene=el(panel,'div');scene.className='plant'
 scene.innerHTML='<svg viewBox="0 0 330 120" role="img" aria-label="Plant, soil probe, controller and pump"><path d="M52 94V31" stroke="#72d7a7" stroke-width="4"/><path fill="#6ec997" d="M52 58Q7 55 12 20Q55 23 52 58M52 44Q58 6 103 11Q93 47 52 44"/><path fill="#ab684b" d="M12 66H100L89 110H24Z"/><path d="M80 94V51H146" fill="none" stroke="#ffc777" stroke-width="3"/><rect x="145" y="32" width="70" height="40" rx="5" fill="#205577"/><text x="154" y="56" fill="white" font-size="11">Controller</text><path d="M215 52H264" stroke="#ffc777" stroke-width="3"/><circle cx="282" cy="52" r="22" fill="#23808d"/><text x="267" y="56" fill="white" font-size="11">Pump</text><path class="water" d="M282 74V104H108V61H90" fill="none" stroke="#64ddff" stroke-width="4"/></svg>'
 range(panel,'Soil moisture',0,100,moisture,v=>{moisture=v;draw()})
 const toggle=action('Disconnect network',()=>{online=!online;draw()})
 const dashboard=text()
 function draw(){const dry=moisture<35;scene.classList.toggle('wet',dry);gauge.textContent='Probe '+moisture+'% · '+(dry?'Pump on':'Pump off');toggle.textContent=online?'Disconnect network':'Reconnect network';dashboard.textContent=online?'Network → Cloud → Dashboard · '+moisture+'% · '+(dry?'Dry soil alert':'No alert'):'Local control active · Remote dashboard offline'}
 draw();return {}
 }
 if(id==='ai'){
 let weights=[0,0,0],epochs=0,index=4
 const labels=text(),grid=el(panel,'div');grid.className='pet-grid'
 const report=text()
 function draw(){
 const p=pets[index],q=score(p,weights)
 grid.replaceChildren(...p[1].replaceAll('/','').split('').map(x=>{const cell=document.createElement('span');cell.className=x==='1'?'ink':'';return cell}))
 labels.textContent='Training set · 2 cats + 2 dogs   /   Test drawing '+(index-3)+' · '+p[0]
 report.textContent='Epoch '+epochs+' · Loss '+fit(weights).loss.toFixed(3)+'\nWeights '+weights.slice(0,2).map(x=>x.toFixed(2)).join(', ')+' · Bias '+weights[2].toFixed(2)+'\nTest prediction · '+(q===.5?'Tie':q>.5?'Dog':'Cat')+' · Dog score '+(100*q).toFixed(1)+'%'
 }
 action('Train 10 epochs',()=>{for(let j=0;j<10;j++)weights=fit(weights).weights;epochs+=10;draw()})
 action('Switch test image',()=>{index=index===4?5:4;draw()})
 action('Reset model',()=>{weights=[0,0,0];epochs=0;draw()});draw();return {}
 }
 if(id==='terminal'){
 const line=pre()
 action('Run mkdir Projects',()=>go(0,true))
 const link=el(panel,'a','Practise more commands');link.href='#terminal/practice'
 return {draw:i=>line.textContent='$ mkdir Projects'.slice(0,Math.min(16,3+i*7))+(i>=8?'\nHome\n  └─ Projects/':'')+(i===11?'\n$  ·  exit 0':'')}
 }
 if(id==='python'){
 const top=el(panel,'small','EXPLORER    /    demo.py     •     Python'),code=pre()
 action('▶ Run example',()=>go(0,true))
 const out=text()
 return {draw:(i,row)=>{code.textContent='1   '+state.trace[0][5].replaceAll('\n','\n    ');out.textContent='TERMINAL   '+(i?'$ python demo.py':'')+(i===11?'\n'+row[5]:'')}}
 }
 if(id==='website'){
 const laptop=el(panel,'div');laptop.className='notebook'
 const chrome=el(laptop,'div','●   ●   ●      /   Sample shop');chrome.className='browser-bar'
 const face=el(laptop,'div');face.className='shop-face'
 el(face,'small','STATIONERY   /   CATALOGUE')
 const form=el(face,'div');form.className='search-strip'
 el(form,'span','Notebook')
 el(form,'button','Search',()=>go(0,true))
 const cursor=el(face,'span','➤');cursor.className='click-pointer';cursor.setAttribute('aria-hidden','true')
 const detail=el(face,'output')
 return {draw:(i,row)=>{
 laptop.classList.toggle('entering',i>2&&i<12)
 cursor.hidden=i!==2
 chrome.textContent=i>2&&i<12?'INSIDE   /   '+row[1]:'●   ●   ●      /   Sample shop'
 detail.textContent=i===12?'Notebook   ·   ₹40':i===0?'Press Search to follow this example':row[4]
 }}
 }
 if(id==='operating-systems'||id==='cloud-computing'||id==='neural-network'){
 const stack=el(panel,'div');stack.className='layer-map'
 const labels=state.trace.map((r,i)=>{const node=el(stack,'button',r[0],()=>go(i));return node})
 return {draw:i=>labels.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))}
 }
 if(['web-application','desktop-applications','mobile-apps'].includes(id)){
 const screen=el(panel,'div');screen.className='screen'
 const title=el(screen,'small'),view=el(screen,'strong')
 const run=el(screen,'button',({'website':'Search products','web-application':'Sign in','mobile-apps':'Upload photo','desktop-applications':'Open editor'})[id],()=>go(0,true))
 return {draw:(i,row)=>{screen.classList.toggle('inside',i>0&&i<state.trace.length-1);title.textContent=i===0?'DEMO DEVICE':row[1];view.textContent=i?row[4]:'Cortex · '+run.textContent}}
 }
 if(id==='database'){
 const t=el(panel,'table'),filter=el(panel,'select');filter.setAttribute('aria-label','Select a student record')
 const out=text()
 for(const [i,n] of ['Asha','Nila','Vikram'].entries()){const row=t.insertRow();row.insertCell().textContent=i+1;row.insertCell().textContent=n;el(filter,'option','ID '+(i+1)).value=i}
 ;(filter.onchange=()=>{Array.from(t.rows).forEach((r,k)=>r.classList.toggle('ink',k===+filter.value));out.textContent='SELECT name FROM students WHERE id = '+(+filter.value+1)+' → '+t.rows[+filter.value].cells[1].textContent})()
 return {}
 }
 if(id==='git'){
 panel.innerHTML='<svg viewBox="0 0 440 120" role="img" aria-label="Git commits branching and merging"><g stroke="#63c8cc" stroke-width="3" fill="none"><path d="M100 30H360"/><path d="M100 30L190 93H280L360 30"/></g><g fill="white"><text x="10" y="35">main</text><text x="10" y="98">feature</text></g></svg>'
 const svg=panel.firstChild
 const points=[[100,30],[190,93],[280,93],[360,30]].map(([x,y])=>{const c=document.createElementNS(svg.namespaceURI,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',9);svg.append(c);return c})
 return {draw:i=>points.forEach((c,k)=>c.setAttribute('fill',k<=i?'#72f4c0':'#38526a'))}
 }
 panel.remove();return {}
}
