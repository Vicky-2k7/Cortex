import {studio} from './studio.js'
import {silence} from './reader.js'
import {basics as hardwareBasics} from './basics.js'
import {practice as basicLab} from './basic-labs.js'
import {lab as developerLab} from './desk.js'
import {search as commandSearch,rights} from './commands.js'
import {paint} from './course.js'
import {learning,curriculum} from './learn.js'
import {find} from './atlas.js'
import {teach,level} from './tutor.js'
import {notes} from './guide.js'
import {paths} from './paths.js'
import {mount} from './retrieval.js'
const visits=new Map()
import {lab} from "./lab.js";import {drag} from "./motion.js";
import{domains,domainById,lessons,byId,catalogue,playground}from'./data.js';
import{Scene,makeModel}from'./engine.js';
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const write=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};let done=read('tv-completed',[]),answers=read('tv-answers',{}),sound=read('tv-sound',false),lastId=read('tv-last','laptop');
done=Array.isArray(done)?done.filter(id=>byId[id]):[];if(typeof answers!=='object'||!answers)answers={};
let current=byId[lastId]||byId.laptop,page="explorer",history=[],depth=0,stage=0,playing=false,playTimer=null,speed=1,toastTimer,voice=null;
const scene=new Scene($("scene"),$("componentLabels"),{onSelect:p=>selectPart(p)});
const say=(text)=>{silence();if(!("speechSynthesis" in window)){toast("Speech playback is unavailable in this browser.");return}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=.92;window.speechSynthesis.speak(u)};
const controller=lab(scene,()=>current,say);
const notifySound=()=>{if(!sound)return;try{let A=window.AudioContext||window.webkitAudioContext;let c=new A();let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(530,c.currentTime);o.frequency.exponentialRampToValueAtTime(920,c.currentTime+.075);g.gain.setValueAtTime(.035,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.13);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.15);o.onended=()=>c.close()}catch{}};
function toast(message){$("toast").textContent=message;$("toast").classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("visible"),3400)}
function button(text,cls,fn){const b=el("button",cls,text);b.type="button";b.addEventListener("click",fn);return b}
function findTopic(s){return find(catalogue,s,byId)[0]}
function setPage(next,opts={}){
 if(!["explorer","universe","catalogue","progress","terminal"].includes(next))return;
 page=next;document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id===next));document.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x.dataset.page===next));
 if(next!=="explorer")stopPlayback();else requestAnimationFrame(()=>scene.resize());
 if(next==="catalogue"){if(opts.domain)$("catalogDomain").value=opts.domain;renderCatalogue()}
 if(next==="terminal")developerLab();if(next==="progress")renderProgress();if(next==="universe")renderUniverse();
 $("sidebar").classList.remove("open");if(!opts.noHash)window.history.replaceState(null,"",next==="explorer"?"#lesson/"+current.id:"#"+next);window.scrollTo({top:0,behavior:"instant"});
}
function domainButton(d,large=false){
 const b=el("button",large?"domain-card":"domain-button");b.style.setProperty("--dcolor",d.color);b.setAttribute("aria-label",d.name);
 const s=el("span","domain-symbol",d.symbol);b.append(s);
 if(large){b.append(el("h3","",d.name),el("p","",d.topics.length+" catalogue entries · "+lessons.filter(l=>l.domain===d.id).length+" interactive lessons"))}
 else b.append(el("span","",d.name));
 if(!large&&d.id===current.domain&&page==="explorer")b.classList.add("active");
 b.addEventListener("click",()=>{notifySound();$("catalogSearch").value="";$("catalogStatus").value="ready";setPage("catalogue",{domain:d.id})});return b;
}
function renderSidebar(){$("domainList").replaceChildren(...domains.map(d=>domainButton(d)));$("soundToggle").textContent="Sound: "+(sound?"on":"off")}
function renderBread(){const root=$("breadcrumb");root.replaceChildren(button("Universe","",()=>setPage("universe")),el("span","separator","›"),button(domainById[current.domain].name,"",()=>setPage("catalogue",{domain:current.domain})));root.append(el("span","separator","›"),el("span","",current.name));$("backBtn").hidden=!history.length;}
function openLesson(id,push=true){
 if(!byId[id])return;visits.set(current.id,{depth,pos:$("unit").dataset.pos,y:scrollY,expanded:[...document.querySelectorAll('#coach details')].map(d=>d.open),hands:$('hands')});if(push&&current.id!==id)history.push(current.id);stopPlayback();current=byId[id];depth=0;stage=0;speed=1;write("tv-last",id);notifySound();setPage("explorer");renderLesson();renderSidebar();const v=visits.get(id);if(v){depth=v.depth;Object.assign($("unit").dataset,{pos:v.pos,level:v.depth});renderDepth();document.querySelectorAll('#coach details').forEach((d,i)=>d.open=v.expanded[i]);if(!push)requestAnimationFrame(()=>window.scrollTo(0,v.y))}
}
function renderLesson(){const d=domainById[current.domain];$("sceneTitle").textContent=current.name;$("sceneSubtitle").textContent="Start with the question or choose a level. You can stay in this lesson throughout."; $("sceneFrame").classList.toggle("flow-scene",!!current.steps);$("sceneType").textContent=d.name.toUpperCase();$("lessonName").textContent=current.name;$("lessonIcon").textContent=d.symbol;$("lessonIcon").style.color=d.color;$("lessonId").textContent="LESSON "+String(lessons.indexOf(current)+1).padStart(2,"0");$("definition").textContent=current.definition;$("example").textContent=current.example;$("failure").textContent=current.failure;renderDepth();renderBread();renderParts();renderQuiz();
 scene.setModel(makeModel(current));renderSim();$("explodeBtn").classList.add("active");$("explodeBtn").querySelector("b").textContent="Assemble";$("rotateBtn").classList.remove("active");$("modelFocus").classList.remove("active");$("sceneGuide").textContent=current.record?"Concept diagram · Select a step to follow the example":current.steps?"Drag to orbit · Select nodes · Run the simulation":"Drag to orbit · Scroll to zoom · Select a component";$("inspection").hidden=true;teach(current,openLesson,controller);learning(current,openLesson,controller)
 const box=visits.get(current.id)?.hands||el('div');box.id='hands';$('hands').replaceWith(box);const beginner=current.id==='binary'||hardwareBasics.some(x=>x.id===current.id&&['Inside a calculation','Reading a byte','Finding saved work','Address width'].includes(x.group));box.hidden=!beginner&&!['rag','ai','cpu','ram','gpu','tcp','quantum'].includes(current.id)
 if(!box.childElementCount&&!box.hidden){if(beginner)basicLab(current.id,box);else if(current.id==='rag')mount(box,controller);else{const id=current.id;import('./try.js').then(m=>m.interactive(id,box))}}
 initializeStudio();controller.init();requestAnimationFrame(()=>scene.resize());
}
function renderDepth(){paint(current,depth);level(current,[0,0,1,2,1,3][depth])}
document.addEventListener('courseStep',e=>{stopPlayback();setStage(e.detail)})
function renderParts(){const grid=$("partsGrid");$("partsTitle").textContent=current.model==="laptop"?"Internal components":current.steps?"Related technologies":"Explore related components";$("partCount").textContent=current.parts.length+" available";grid.replaceChildren(...current.parts.map(p=>{let b=el("button","part-card");b.append(el("span","part-icon",p.icon));let content=el("span");content.append(el("strong","",p.name),el("small","","Explore 3D lesson"));b.append(content);b.addEventListener("click",()=>openLesson(p.id));return b}))}
const partInfo={"GPU compute units":"Parallel arithmetic units process many data elements together; their organization differs from CPU cores.","Heat spreader":"A metal cover that spreads heat from the silicon die toward the cooler.","Keycaps":"Visible keys transfer finger pressure to switches underneath.","Fan":"Rotating blades move air across warm surfaces.","Heat sink":"Metal fins provide more surface area for heat transfer.","Source":"The source terminal is one end of a field-effect transistor's conducting channel.","Drain":"The drain terminal is the other end of the conducting channel.","Gate":"An electrical signal at the gate controls the channel.","Channel":"The gate's electric field controls conduction through this region.","Power connection":"Connects battery power to the laptop's power management circuits.","Battery cell":"An electrochemical cell stores and supplies energy.","Container":"A running instance with isolated processes and configured resources. This illustration shows shared hosting, not a separate guest operating system.","Register":"A tiny storage location for an immediate value in a processor.","Cache level":"A layer of faster storage that keeps copies of needed memory data.","Input":"The data that enters a process for transformation.","Output":"The computed result leaving a process.","Hidden layer":"Units transform input values according to learned weights.","Initial commit":"The project history begins with a recorded snapshot.","Main commit":"The primary line advances through a new commit.","Feature commit":"This commit belongs to an independent branch.","Feature update":"The feature branch gains another recorded snapshot.","Merge commit":"A merge commit can join multiple lines of development."};
function selectPart(p){
 notifySound();
 if(p.name==="GPU compute units"){controller.seek(1);return}if(p.name==="EC"){toast("The embedded controller detects the power request and coordinates startup.");return}if((current.record||current.id==='rag')&&controller.inspect(p))return; if(p.power){controller.seek(0,true);return}
 if(p.id&&byId[p.id]){
 controller.stop();scene.active=scene.model.parts.indexOf(p);scene.focusAt(p.pos.map((x,i)=>x+p.spread[i]*scene.explode),1.5)
 const info=$('inspection'),l=byId[p.id],flow=paths[p.id]||l.steps
 info.hidden=false;info.replaceChildren(el('strong','',notes[p.id][0]),el('p','',notes[p.id][1]),el('p','',flow[0].note+' → '+flow.at(-1).note),button('Explore branches','outline',()=>$('studio').focusPart(l.id)),button('Inside '+l.name,'primary',()=>openLesson(l.id)),button('Whole model','outline',()=>{info.hidden=true;scene.home();scene.active=null}))
 return}
 if(current.model==="binary"&&p.bit!==undefined){const i=p.bit;let bits=read("tv-binary",[1,0,1,0]);bits[i]=bits[i]?0:1;write("tv-binary",bits);updateBinary(bits);return}
 const i=current.steps?.findIndex(s=>s.name===p.name);if(i!==undefined&&i>=0){setStage(i);return}
 if(current.model==="logic"){toast("Use Input A and Input B below to see the AND gate's output.");return}
 const key=Object.keys(partInfo).find(k=>p.name.startsWith(k));toast(p.name+": "+(partInfo[key]||"Select its related lesson in the component list to explore the underlying technology."));
}
function renderQuiz(){
 const q=current.quiz,wrap=$("quiz");wrap.replaceChildren(el("h3","","Knowledge check"),el("p","",q.q));
 q.answers.forEach((answer,i)=>{let b=button(answer,"",()=>{answers[current.id]=i;write("tv-answers",answers);renderQuiz();notifySound()});if(answers[current.id]===i)b.classList.add(i===q.correct?"correct":"wrong");wrap.append(b)});
 const answered=Object.hasOwn(answers,current.id);if(answered){wrap.append(el("div","quiz-feedback",answers[current.id]===q.correct?"Correct. "+q.feedback:"Not quite. Try a different answer."))}
 const isDone=done.includes(current.id);$("completeBtn").disabled=answers[current.id]!==q.correct||isDone;$("completeBtn").textContent=isDone?"✓ Lesson completed":"Mark lesson complete";$("completeHint").textContent=isDone?"Saved to your learning record.":answers[current.id]===q.correct?"You can now complete this lesson.":"Answer the knowledge check correctly to complete.";
}
let jump
function stopPlayback(){silence();clearTimeout(jump);controller.stop()}
function setStage(i){controller.seek(i)}
function renderSim(){const root=$("simulation");root.replaceChildren();root.hidden=true;
 if(current.model==="binary"){root.hidden=false;const h=el("div","sim-head");h.append(el("h3","","Binary switchboard"));root.append(h);let m=el("div","sim-steps");m.id="binaryBtns";root.append(m);let n=el("div","sim-note");n.id="binaryValue";root.append(n);requestAnimationFrame(()=>updateBinary(read("tv-binary",[1,0,1,0])));return}
 if(current.model==="logic"){root.hidden=false;const h=el("div","sim-head");h.append(el("h3","","AND-gate simulator"));root.append(h);let bits=[0,0];const box=el("div","sim-steps"),output=el("p","sim-note");const update=()=>{box.replaceChildren(...bits.map((v,i)=>button("Input "+(i?"B":"A")+": "+v,v?"active":"",()=>{bits[i]=1-bits[i];update()})));output.textContent="Output: "+(bits[0]&bits[1])+" — Both inputs must be 1 for an AND gate to output 1.";if(scene.model?.mode==="logic"){scene.model.parts[1].shapes[0].color=bits[0]?"#65ded4":"#263e4a";scene.model.parts[2].shapes[0].color=bits[1]?"#65ded4":"#263e4a";scene.model.parts[4].shapes[0].color=(bits[0]&bits[1])?"#65ded4":"#263e4a"}};root.append(box,output);requestAnimationFrame(update);return}
 if(current.id==='api'){root.hidden=false;root.append(button('Simulate server error','outline',()=>{scene.blocked=!scene.blocked;controller.seek(4);root.firstChild.textContent=scene.blocked?'Restore normal response':'Simulate server error'}))}
}
function updateBinary(bits){if(current.model!=="binary")return;if(!Array.isArray(bits)||bits.length!==4)bits=[1,0,1,0];const row=$("binaryBtns");if(!row)return;row.replaceChildren(...bits.map((v,i)=>button((v?"1":"0"),v?"active":"",()=>{let copy=bits.slice();copy[i]=v?0:1;write("tv-binary",copy);updateBinary(copy)})));$("binaryValue").textContent=bits.join("")+"₂ = "+parseInt(bits.join(""),2)+"₁₀ · weights 8, 4, 2, 1";if(scene.model?.mode==="binary")bits.forEach((v,i)=>{const shape=scene.model.parts[i+1].shapes[0];shape.color=v?"#55dddc":"#243746";shape.glow=!!v})}
function renderCatalogue(){
 const q=$("catalogSearch").value.trim().toLowerCase(),domain=$("catalogDomain").value,status=$("catalogStatus").value;
 const found=find(catalogue,q,byId).filter(t=>(domain==="all"||t.domain===domain)&&(status==="all"||(status==="ready"&&t.id)||(status==="planned"&&!t.id)));
 $("catalogStats").textContent=found.length+" entries · "+found.filter(t=>t.id).length+" ready to explore";
 const grid=$("catalogGrid");grid.replaceChildren(...found.map(t=>{let card=el("div","catalog-item "+(t.id?"ready":"planned"));let label=el("span","status-pill "+(t.id?"ready":""),t.id?(byId[t.id].record?"Guided article":"Interactive lesson"):"In catalogue · planned");card.append(label,el("h3","",t.topic),el("p","",domainById[t.domain].name));if(t.id){card.append(el("p","",byId[t.id].definition),button("Enter lesson","",()=>openLesson(t.id)))}else{card.append(el("p","","Dedicated visualization not yet published."))}return card}));
 if(!found.length)grid.append(el("p","sub","No matching concepts. Try another search."));
}
function renderProgress(){let ready=lessons.length,finished=done.length;const rows=[["Interactive lessons",ready],["Completed lessons",finished],["Completion",Math.round(finished/ready*100)+"%"]];$("progressCards").replaceChildren(...rows.map(([label,number])=>{let d=el("div","progress-card");d.append(el("span","sub",label),el("strong","",number));return d}));$("progressDomains").replaceChildren(...domains.map(domain=>{let avail=lessons.filter(l=>l.domain===domain.id),num=avail.filter(l=>done.includes(l.id)).length;let d=el("div","progress-row");let top=el("div","row-head");top.append(el("span","",domain.name),el("span","sub",num+" / "+avail.length+" interactive lessons"));let bar=el("div","bar");let fill=el("i");fill.style.width=(avail.length?num/avail.length*100:0)+"%";bar.append(fill);d.append(top,bar);return d}))}
function renderUniverse(){$("universeGrid").replaceChildren(...domains.map(d=>domainButton(d,true)));$("playgroundGrid").replaceChildren(...playground.map(([name,id])=>{const card=el("div","catalog-item "+(id?"ready":"planned"));card.append(el("span","status-pill "+(id?"ready":""),id?"Related lesson available":"Experiment planned"),el("h3","",name),el("p","",id?"Explore the foundation. The full hands-on experiment is planned.":"The hands-on experiment is not yet published."));if(id)card.append(button("Open "+byId[id].name,"",()=>openLesson(id)));return card}));drawUniverse()}
let universeYaw=.15,universePitch=.4,universeHit=[];const uCanvas=$("universeCanvas"),uCtx=uCanvas.getContext("2d");
function drawUniverse(){if(page!=="universe")return;const r=uCanvas.getBoundingClientRect();if(r.width<1)return;const d=Math.min(2,devicePixelRatio||1);uCanvas.width=r.width*d;uCanvas.height=r.height*d;uCtx.setTransform(d,0,0,d,0,0);let w=r.width,h=r.height,scale=Math.min(w,h)*.31;const project=(x,y,z)=>{let a=x*Math.cos(universeYaw)-z*Math.sin(universeYaw),b=x*Math.sin(universeYaw)+z*Math.cos(universeYaw);return{x:w/2+a*scale,y:h/2-(y*Math.cos(universePitch)-b*Math.sin(universePitch))*scale,z:b,scale:1+b*.17}};uCtx.clearRect(0,0,w,h);universeHit=[];
 let nodes=domains.map((dom,i)=>{let angle=i*Math.PI*2/domains.length;let pos=project(Math.cos(angle),Math.sin(i*1.7)*.24,Math.sin(angle));return{...pos,dom}});const core=project(0,0,0);
 for(let n of nodes){uCtx.strokeStyle=n.dom.color+"66";uCtx.lineWidth=1;uCtx.beginPath();uCtx.moveTo(core.x,core.y);uCtx.lineTo(n.x,n.y);uCtx.stroke()}
 for(let radius of [.59,.98,1.25]){uCtx.strokeStyle="#5c9abf55";uCtx.beginPath();for(let i=0;i<=120;i++){let a=i*2*Math.PI/120;let p=project(Math.cos(a)*radius,0,Math.sin(a)*radius);if(!i)uCtx.moveTo(p.x,p.y);else uCtx.lineTo(p.x,p.y)}uCtx.stroke()}
 let grad=uCtx.createRadialGradient(core.x,core.y,2,core.x,core.y,45);grad.addColorStop(0,"#acfafa");grad.addColorStop(.23,"#357c9d");grad.addColorStop(1,"#10394f00");uCtx.fillStyle=grad;uCtx.fillRect(core.x-50,core.y-50,100,100);uCtx.textAlign="center";uCtx.fillStyle="#b7eff6";uCtx.font="600 13px system-ui";uCtx.fillText("CORTEX",core.x,core.y+4);
 nodes.sort((a,b)=>a.z-b.z).forEach(n=>{const radius=21*n.scale;uCtx.shadowBlur=17;uCtx.shadowColor=n.dom.color;uCtx.fillStyle="#142b3b";uCtx.strokeStyle=n.dom.color;uCtx.lineWidth=1.8;uCtx.beginPath();uCtx.arc(n.x,n.y,radius,0,Math.PI*2);uCtx.fill();uCtx.stroke();uCtx.shadowBlur=0;uCtx.font="19px system-ui";uCtx.fillStyle=n.dom.color;uCtx.fillText(n.dom.symbol,n.x,n.y+6);uCtx.font="11px system-ui";uCtx.fillStyle="#d0e8f6";uCtx.fillText(n.dom.name,n.x,n.y+radius+14);universeHit.push({...n,radius})});
}
let up=null;uCanvas.addEventListener("pointerdown",e=>{up={x:e.clientX,y:e.clientY,moved:false};uCanvas.setPointerCapture(e.pointerId)});uCanvas.addEventListener("pointermove",e=>{if(!up)return;let dx=e.clientX-up.x,dy=e.clientY-up.y;if(Math.abs(dx)+Math.abs(dy)>2)up.moved=true;[universeYaw,universePitch]=drag(universeYaw,universePitch,dx,dy);up.x=e.clientX;up.y=e.clientY;drawUniverse()});uCanvas.addEventListener("pointerup",e=>{if(up&&!up.moved){const r=uCanvas.getBoundingClientRect();const hit=universeHit.slice().reverse().find(n=>Math.hypot(n.x-(e.clientX-r.left),n.y-(e.clientY-r.top))<n.radius+8);if(hit){$("catalogSearch").value="";$("catalogStatus").value="ready";setPage("catalogue",{domain:hit.dom.id})}}up=null});new ResizeObserver(drawUniverse).observe(uCanvas);
function renderCommand(){const q=$("commandInput").value.trim().toLowerCase(),root=$("commandResults");let matches=find(catalogue,q,byId).slice(0,12);root.replaceChildren(...matches.map(t=>{let b=el("button","command-result");let a=el("span");a.append(el("strong","",t.topic),el("small","",domainById[t.domain].name));b.append(a,el("span","status-pill "+(t.id?"ready":""),t.id?"Explore":"Planned"));b.addEventListener("click",()=>chooseTopic(t));return b}));if(q){
 const jump=(text,url)=>root.append(button(text,'command-result',()=>{$('commandDialog').close();location.hash=url}))
 for(const item of commandSearch(q).slice(0,5))jump(item.tool+' · '+item.name,'#terminal/reference/'+item.id)
 for(const item of rights.filter(x=>x.name.toLowerCase().includes(q)).slice(0,3))jump('Rights · '+item.name,'#terminal/licenses/'+encodeURIComponent(item.name))
 }
 if(!root.children.length)root.append(el("p","sub","No concepts found."))}
function chooseTopic(t){$("commandDialog").close();if(t.id)openLesson(t.id);else{$("catalogSearch").value=t.topic;$("catalogStatus").value="all";setPage("catalogue",{domain:t.domain});toast("This concept is in the catalogue; its interactive scene is not yet published.")}}
function openCommand(activateVoice=false){if(!$("commandDialog").open)$("commandDialog").showModal();$("commandInput").value="";renderCommand();$("commandInput").focus();$("voiceStatus").textContent="Say the name of a technology.";if(activateVoice)startRecognition()}
function startRecognition(){const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Rec){$("voiceStatus").textContent="Voice recognition isn't available here. Use the typed command.";return}if(voice){try{voice.abort()}catch{}}
 try{voice=new Rec();voice.lang="en-IN";voice.interimResults=false;voice.continuous=false;voice.onstart=()=>{$("voiceStatus").textContent="Listening… Say 'open CPU' or a topic."};voice.onresult=e=>{const heard=e.results[0][0].transcript.trim();const normalized=heard.toLowerCase().replace(/^(show|open|explore|find|take me to)\s+(the\s+)?/,"").replace(/[.!?]+$/,"").replace(/\bc p u\b/g,"cpu").replace(/\ba p i\b/g,"api").replace(/\br a g\b/g,"rag");$("commandInput").value=normalized;renderCommand();$("voiceStatus").textContent="Heard: "+heard;command(heard)};voice.onerror=e=>{$("voiceStatus").textContent=e.error==="not-allowed"?"Microphone permission denied. Type a command instead.":"Voice input unavailable. Type a command instead."};voice.onend=()=>{voice=null};voice.start()}catch{$("voiceStatus").textContent="Unable to start microphone. Type a command instead."}
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.page==="catalogue"){$("catalogDomain").value="all";$("catalogSearch").value="";$("catalogStatus").value="ready"}setPage(b.dataset.page);renderSidebar()}));
$("brand")?.addEventListener("click",()=>setPage("explorer"));document.querySelector(".brand").addEventListener("click",e=>{e.preventDefault();setPage("explorer")});
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("backBtn").addEventListener("click",()=>{let id=history.pop();if(id)openLesson(id,false)});
document.querySelectorAll("[data-depth]").forEach(b=>b.addEventListener("click",()=>{depth=Number(b.dataset.depth);renderDepth();$("studio").refreshVoice?.()}));
$("explodeBtn").addEventListener("click",()=>{const state=scene.toggleExplosion();$("explodeBtn").classList.toggle("active",state);$("explodeBtn").querySelector("b").textContent=state?"Assemble":"Explode";notifySound()});
$("rotateBtn").addEventListener("click",()=>{scene.orbit=!scene.orbit;$("rotateBtn").classList.toggle("active",scene.orbit)});
$("zoomOut").addEventListener("click",()=>scene.setZoom(scene.aim*.84));$("zoomIn").addEventListener("click",()=>scene.setZoom(scene.aim*1.19));
$("modelFocus").addEventListener("click",()=>{scene.focus=!scene.focus;scene.setZoom(scene.focus?1.48:1);$("modelFocus").classList.toggle("active",scene.focus)});
$("resetView").addEventListener("click",()=>{scene.reset();$("rotateBtn").classList.remove("active");$("modelFocus").classList.remove("active");$("explodeBtn").classList.add("active");$("explodeBtn").querySelector("b").textContent="Assemble"});
$("listenBtn").addEventListener("click",()=>say(current.name+". "+$("definition").textContent+" "+$("explanation").textContent));
$("completeBtn").addEventListener("click",()=>{if(answers[current.id]!==current.quiz.correct||done.includes(current.id))return;done.push(current.id);write("tv-completed",done);renderQuiz();toast("Lesson completed: "+current.name);notifySound()});
$("resetProgress").addEventListener("click",()=>{if(confirm("Reset all completed lessons and quiz answers on this device?")){done=[];answers={};write("tv-completed",done);write("tv-answers",answers);renderProgress();renderQuiz();toast("Learning progress reset.")}});
$("soundToggle").addEventListener("click",()=>{sound=!sound;write("tv-sound",sound);renderSidebar();notifySound()});
$("searchBtn").addEventListener("click",()=>openCommand(false));$("voiceBtn").addEventListener("click",()=>openCommand(true));$("startVoice").addEventListener("click",startRecognition);$("closeDialog").addEventListener("click",()=>$("commandDialog").close());$("commandDialog").addEventListener("close",()=>{if(voice)try{voice.abort()}catch{}});
$("commandInput").addEventListener("input",renderCommand);$("commandInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();e.stopPropagation();command(e.target.value)}});document.addEventListener("keydown",e=>{if(!document.querySelector("#gate").open&&e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement?.tagName)){e.preventDefault();openCommand(false)}});
$("catalogDomain").append(new Option("All domains","all"),...domains.map(d=>new Option(d.name,d.id)));["catalogSearch","catalogDomain","catalogStatus"].forEach(id=>$(id).addEventListener(id==="catalogSearch"?"input":"change",renderCatalogue));
window.addEventListener("pagehide",()=>{stopPlayback();voice?.abort();scene.orbit=false})
window.addEventListener("hashchange",()=>{let h=window.location.hash.slice(1);if(h.startsWith("terminal/"))return setPage("terminal",{noHash:true});if(h.startsWith("lesson/")&&byId[h.slice(7)])openLesson(h.slice(7),false);else if(["explorer","universe","catalogue","progress","terminal"].includes(h))setPage(h,{noHash:true})});
curriculum(openLesson);$("catalogStatus").value="ready";const initial=location.hash.slice(1);if(initial.startsWith("lesson/")&&byId[initial.slice(7)])current=byId[initial.slice(7)];renderSidebar();renderLesson();if(initial.startsWith("terminal/"))setPage("terminal",{noHash:true});else if(["universe","catalogue","progress","terminal"].includes(initial))setPage(initial);else setPage("explorer");

function command(raw){
 const q=raw.trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\b(c p u|g p u|r a m|a p i|s s d|r a g)\b/g,v=>v.replaceAll(' ',''))
 const close=()=>$('commandDialog').close()
 if(/turn on|power on|boot laptop/.test(q)){close();openLesson('laptop');controller.seek(0,true);return}
 if(/^(pause|stop|resume|start|restart|play|next|explain what happens next)\b/.test(q)){close();setPage('explorer');if(/pause|stop/.test(q))controller.stop();else if(q.includes('next')){controller.next();if(q.includes('explain'))say($('message').textContent)}else if(q.includes('restart'))controller.seek(0,true);else if($('run').textContent!=='Pause')controller.toggle();return}
 const name=q.replace(/^(show me how|show me|show|open|explore|find|zoom into|take me to) +/,'').replace(/^the /,'').replace(/ works?$/,'')
 let t=findTopic(name);if(name&&(!t||!t.id)){let match=commandSearch(name)[0];if(match){close();location.hash='#terminal/reference/'+match.id;return}}
 if(!t||!name){$('voiceStatus').textContent='No command found. Try “Show me the CPU”.';return}
 chooseTopic(t);if(t.id&&q.includes('works'))controller.seek(0,true);if(t.id&&q.includes('zoom'))scene.setZoom(1.5)
}
$('view').onchange=e=>{scene.view=e.target.value;$('cut').hidden=scene.view!=='Section';scene.cut=+$('cut').value}
$('cut').oninput=e=>scene.cut=+e.target.value
$('motion').checked=scene.reduced
$('motion').onchange=e=>{scene.reduced=e.target.checked;document.body.classList.toggle('still',scene.reduced);scene.orbit=false}

$('labels').onchange=e=>$('componentLabels').hidden=!e.target.checked
$('edges').onchange=e=>scene.noEdges=!e.target.checked
$('flow').onchange=e=>scene.noFlow=!e.target.checked
$('wide').onclick=async()=>{const frame=document.querySelector('.lab');try{if(document.fullscreenElement)await document.exitFullscreen();else if(frame.requestFullscreen)await frame.requestFullscreen();else throw Error()}catch{frame.classList.toggle('wideLab');$('wide').textContent=frame.classList.contains('wideLab')?'Exit fullscreen':'Fullscreen'}}
document.onfullscreenchange=()=>$('wide').textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen'

import {mentor} from './mentor.js'
mentor(()=>({l:current,page,score:answers[current.id]===undefined?'No quiz attempt':answers[current.id]===current.quiz.correct?'Last quiz correct, verify transfer':'Last quiz missed, review prerequisites'}))

function initializeStudio(){
 const toggle=$('modelToggle'),lab=toggle.parentElement
 const flip=flat=>{
 lab.classList.toggle('flat',flat)
 toggle.textContent=flat?'Show optional spatial model':'Hide spatial model'
 toggle.setAttribute('aria-expanded',String(!flat))
 if(!flat)requestAnimationFrame(()=>scene.resize())
 }
 flip(current.model==='flow')
 toggle.onclick=()=>flip(!lab.classList.contains('flat'))
 $('studio').dataset.area=current.domain
 studio(current,openLesson,controller)
}
document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{
 document.querySelector('[data-depth="'+b.dataset.track+'"]').click()
 $('studio').openWalk()
})
