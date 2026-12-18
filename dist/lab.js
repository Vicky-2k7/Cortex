import {paths,routes} from './paths.js'
import {Clock} from './motion.js'
const $=s=>document.getElementById(s)
const failures={EC:[0,'No standby power. The controller cannot detect the button.'],RAM:[3,'Memory training failed. Startup stops before the loader can run.'],SSD:[4,'No bootable drive found. Firmware may offer recovery or try another device.'],GPU:[7,'Graphics initialization failed. The system may still run without a visible desktop.']}
export function lab(s,lesson,speak){
 const clock=new Clock(update),saved=new Map()
 let steps,l,targets,started=false,fail='',reading=false,manual=false
 function stop(){clock.run=false;window.speechSynthesis?.cancel();if($('run'))$('run').textContent=started?'Resume':'Start'}
 function update(){
 const i=clock.i,a=steps[i],boot=l.id==='laptop',end=boot&&i===8,at=targets[i],parts=s.model.parts
 const exp=$('hands')
 if(l.id==='rag'){exp.report=()=>{$('evidence').textContent=started?(i<5?'Prepare documents':'Answer a question')+' · '+(i+1)+' / 13\n'+(exp.result[i]||'No evidence available'):'Change the notes or question below, then start.'};exp.report()}
 const broken=boot&&fail&&failures[fail][0]===i
 if(broken)clock.run=false
 s.phase=clock.phase;s.ready=end;s.active=started&&!end?at:null;s.fault=broken?parts.findIndex(p=>p.name===fail):null
 s.energy=boot&&i===1;s.lit=boot&&started&&i>0&&!end?parts.map((_,k)=>k).filter(k=>k>1):[]
 s.activeScan=started&&!broken&&!s.reduced;s.wires=!started||broken||end?[]:boot&&i===0?[[at,parts.findIndex(p=>p.name==='EC')]]:boot&&i===1?[[parts.findIndex(p=>p.name==="Battery"),at],[parts.findIndex(p=>p.name==="EC"),at],...s.lit.filter(j=>!parts[j].power&&parts[j].name!=="Battery").map(j=>[at,j])]:l.model==='neural'?s.model.links.filter(([u,v])=>i===0?u===0:i===1?u>0&&u<4:v===7):i?[[targets[i-1],at]]:[]
 s.expTarget=boot&&(!started||end)?0:1; if(!manual||end){
 const p=parts[at];if(!started||end||!p)s.home();else s.focusAt(p.pos.map((x,k)=>(x+p.spread[k]*s.expTarget)*.63),boot?(s.w<550?1.08:1.28):1.13)}
 $('explodeBtn').querySelector('b').textContent=s.expTarget?'Assemble':'Explode'
 $('run').textContent=broken?'Retry':!started?(boot?'⏻ Power on':'Start'):clock.run?'Pause':clock.phase===1?'Replay':'Resume'
 $('prior').disabled=!started||!i;$('after').disabled=!!broken||i===steps.length-1
 $('cue').textContent=broken?'Startup interrupted':!started?(boot?'Standby':'Ready'):a.name
 $('message').textContent=broken?failures[fail][1]:!started?(boot?'Press power to follow a cold start from battery to sign-in.':'Start the guided sequence or inspect a part.'):a.note
 $('detail').textContent=started?(a.detail||l.depth[2]):l.definition
 $('track').querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('on',started&&k===i);b.disabled=!!(fail&&k>failures[fail][0])})
 if(s.blocked&&i===steps.length-1){$("message").textContent=l.id==="api"?"500 · The server failed. Show an error instead of the requested data.":"Dropped by policy. No packet reaches the server.";s.fault=at}
 $('message').classList.toggle('bad',!!broken)
 if(l.id==='rag'&&i===5)s.wires=[]
 if(l.id==='rag'&&i===7)s.wires=[[4,7],[6,7]]
 if(l.id==='backpropagation'&&i>0)s.wires=[[targets[i-1],at]]
 if(l.id==='laptop'&&i===5)s.wires=[[parts.findIndex(p=>p.name==='SSD'),at]]
 $('key').textContent=broken||s.blocked?'✕ Blocked':!started?'◇ Select a part':s.energy?'⚡ Power':i===steps.length-1?'✓ Output':l.domain==='ai'?'◆ Model flow':'→ Signal'
 s.tint=broken||s.blocked?'#ff816f':s.energy?'#ffbe49':i===steps.length-1?'#7ef9ad':l.domain==='ai'?'#ec98ff':'#69eaff'
 $('key').style.color=s.tint
 if(reading&&started&&clock.phase===0)speak($('message').textContent)
 }
 function seek(i,run=false){$("inspection").hidden=true;window.speechSynthesis?.cancel();started=true;clock.seek(fail?Math.min(i,failures[fail][0]):i,run)}
 function toggle(){if(clock.run)return stop();if(!started||clock.phase===1||s.fault!=null)return seek(0,true);clock.run=true;update()}
 function init(){
 if(l&&started)saved.set(l.id,[clock.i,clock.phase,fail])
 l=lesson();steps=paths[l.id]||l.steps;started=false;fail='';manual=false;reading=false;clock.rate=1
 targets=steps.map((a,i)=>a.target?s.model.parts.findIndex(p=>p.name===a.target):routes[l.id]?.[i]??i)
 const boot=l.id==='laptop'
 $('sequence').innerHTML='<div class="captionLine"><strong id="cue"></strong><span>Conceptual flow · '+(boot?'Power and data':'Guided steps')+'</span></div><p id="message" aria-live="polite"></p><div id="track"></div><div class="transport"><button id="run"></button><button id="prior">Previous</button><button id="after">Next</button><button id="again">Restart</button><select aria-label="Speed" id="rate"><option>0.5×</option><option selected>1×</option><option>1.5×</option><option>2×</option></select><label><input id="manual" type="checkbox"> Free camera</label><label><input type="checkbox" id="read"> Narrate</label></div><details><summary>Technical detail</summary><p id="detail"></p></details><div id="labInput"></div>'
 if(l.id==='rag')$('message').insertAdjacentHTML('afterend','<pre id="evidence"></pre>')
 steps.forEach((a,i)=>{let b=document.createElement('button');b.title=a.name;b.setAttribute('aria-label',a.name+' step');b.textContent=a.name;b.onclick=()=>seek(i);$('track').append(b)})
 $('read').onchange=e=>{reading=e.target.checked;if(reading)speak($('message').textContent);else window.speechSynthesis?.cancel()}
 $('manual').onchange=e=>{manual=e.target.checked;if(!manual)update()}
 $('run').onclick=toggle;$('again').onclick=()=>seek(0,true);$('prior').onclick=()=>seek(clock.i-1);$('after').onclick=()=>seek(started?clock.i+1:0)
 $('rate').onchange=e=>clock.rate=parseFloat(e.target.value)
 clock.load(steps.length)
 if(boot){s.explode=0;$('labInput').innerHTML='<label>Fault test <select id="fault"><option value="">Normal boot</option><option value="EC">No standby power</option><option>RAM</option><option>SSD</option><option>GPU</option></select></label> <small>Typical x86 / UEFI path · timing and checks vary by system.</small>'
 $('fault').onchange=e=>{fail=e.target.value;seek(0,true)}}
 else experiment(l,s)
 let resume=saved.get(l.id);if(resume){fail=resume[2];if(boot)$('fault').value=fail;seek(resume[0]);clock.phase=resume[1];update()}
 $('view').value='Solid';$('cut').hidden=true
 }
 s.step=dt=>{if(!l)return;clock.advance(dt);s.phase=clock.phase;s.pressed=l.id==='laptop'&&started&&!clock.i&&clock.phase<.18}
 s.manual=()=>{manual=true;$('manual').checked=true;$('rotateBtn').classList.remove('active')}
 return{init,stop,toggle,seek,next:()=>seek(started?clock.i+1:0),inspect:p=>{let k=targets.indexOf(s.model.parts.indexOf(p));if(k<0)return false;seek(k);return true}}
}
function experiment(l,s){
 const r=$('labInput')
 if(l.id==='inference'){
 r.innerHTML='<label>New input <input id="inVal" type="range" min="0" max="10" value="3"></label><output id="outVal"></output>'
 ;($('inVal').oninput=()=>{let x=+$('inVal').value;$('outVal').textContent='Fixed rule · 2 × '+x+' + 1 = '+(2*x+1)})()
 }else if(['training','backpropagation','neural-network'].includes(l.id)){
 r.innerHTML='<strong>One linear neuron · input 2 · target 4</strong><label> Weight <input id="weight" type="range" min="-2" max="3" step=".01" value=".5"></label><label> Bias <input id="bias" type="range" min="-2" max="2" step=".01" value="0"></label><output id="prediction"></output>'+(l.id==='inference'?'':'<button id="learn">Train one step</button>')
 const draw=()=>{const w=+$('weight').value,b=+$('bias').value,y=w*2+b,e=y-4;$('prediction').textContent='2 × '+w+' + '+b+' = '+y.toFixed(2)+' · ½ error² = '+(e*e/2).toFixed(3)+' · gradients '+(2*e).toFixed(2)+', '+e.toFixed(2);s.strength=0;return e}
 $('weight').oninput=$('bias').oninput=draw;if($('learn'))$('learn').onclick=()=>{let e=draw();$('weight').value-=(.2*e);$('bias').value-=(.1*e);draw()};draw()
 }else if(['attention','transformer'].includes(l.id)){
 r.innerHTML='<label>First attention score <input id="score" type="range" min="-4" max="4" value="1"></label><output id="shares"></output><div id="sharebar"></div>'
 ;($('score').oninput=()=>{const x=Math.exp(+$('score').value),p=x/(x+2);$('shares').textContent='Softmax for ['+$('score').value+', 0, 0] · '+[p,(1-p)/2,(1-p)/2].map(v=>(100*v).toFixed(1)+'%').join(' / ');$('sharebar').style.background='linear-gradient(90deg,#55eee5 '+p*100+'%,#9978ed '+p*100+'% '+(50+p*50)+'%,#faba63 '+(50+p*50)+'%)'})()
 }else if(l.id==='firewall'){
 r.innerHTML='<label>Test TCP port <select id="port"><option>443</option><option>80</option></select></label><output id="decision"></output>'
 ;($('port').onchange=()=>{s.blocked=$('port').value!=='443';$('decision').textContent=s.blocked?'Dropped at firewall':'Allowed to server'})()
 }else if(l.id==='encryption'){
 r.innerHTML='<label>Toy XOR · four-bit message <input id="plain" type="range" min="0" max="15" value="5"></label><output id="coded"></output><small>Fixed mask 1010 illustrates reversibility only. Unsuitable for security.</small>'
 ;($('plain').oninput=()=>{const x=+$('plain').value;$('coded').textContent=[x,x^10,(x^10)^10].map(n=>n.toString(2).padStart(4,'0')).join(' → ')})()
 }
}
