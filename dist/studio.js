import {trials} from './playground.js'
import {internals,moreBranches} from './inside.js'
import {laboratory} from './laboratory.js'
import {chapters} from './chapters.js'
import {experiment} from './experiment.js'
import compiled from './compiled.js'
import {byId} from './data.js'
import {course} from './course.js'
import {stages,authored} from './traces.js'
import {matrix,choices} from './choices.js'
import {reader,silence} from './reader.js'
const make=(p,t,text='',click)=>{
 const el=document.createElement(t);el.textContent=text;p.append(el)
 if(click){el.type='button';el.onclick=click}
 return el
}
const rail=p=>{const e=make(p,'div');e.className='rail';return e}
const button=(p,t,f,on)=>{const b=make(p,'button',t,f);if(on!==undefined)b.setAttribute('aria-pressed',String(on));return b}
const extra={
 'control-unit':['Control unit','Coordinates the movements and operations needed to follow an instruction.','For an addition, it tells the calculation circuit which operation to perform and when to store the answer.'],
 decoder:['Instruction decoder','Recognizes the action encoded in a machine instruction.','An addition instruction specifies an operation and operands. Some processors split an instruction into smaller internal operations.'],
 execution:['Execution units','Circuits that perform the requested work.','An integer unit can add two counts. Other units handle operations such as multiplication of decimal approximations.'],
 l1:['L1 cache','A small, fast store close to the core.','First check whether the block containing your data is here. A miss sends a request farther out.'],
 l2:['L2 cache','A larger store behind the first cache.','If L1 misses, this level may supply a copy without going to main memory.'],
 l3:['L3 cache','A later cache, often shared among cores.','In this example a miss here leads to a memory request. Cache arrangements vary by chip.'],
 kernel:['Kernel','The operating system core manages access to resources.','When a program asks to read a file, the kernel checks access and coordinates the work.'],
 driver:['Device driver','Software that knows how to communicate with a device.','A storage driver translates requests into operations the controller can accept.'],
 tokenizer:['Tokenizer','Splits a sequence of characters into pieces.','In Python these pieces follow language rules. A language model uses a different vocabulary to turn text into token IDs.'],
 output:['Output layer','Turns the final representation into scores.','In a language model each score corresponds to a possible next token.'],
 resolver:['Resolver','Looks up a network address for a name.','A cached result can save a trip to another name server.'],
 index:['Index','A structure that helps locate a record.','An ordered index can narrow a search quickly. Keeping it updated adds work during writes.']
}
const tree={
 laptop:'motherboard gpu ssd battery cooling keyboard',motherboard:'cpu ram ssd',cpu:'cpu-cores control-unit decoder execution registers cache', 'cpu-cores':'control-unit execution registers cache',execution:'alu',cache:'l1 l2 l3',
 'operating-systems':'kernel file-systems driver',kernels:'processes scheduling drivers',windows:'kernels processes drivers',macos:'kernels processes drivers',kernel:'scheduling virtual-memory system-calls',linux:'kernel shell file-systems',python:'tokenizer compiler interpreter operating-systems',gpt:'tokenizer embeddings transformer output','generative-ai':'llm diffusion-models',transformer:'attention',llm:'tokenizer embeddings transformer output','web-application':'frontend backend authentication database','desktop-applications':'gui processes file-systems','software-architecture':'web-application mobile-apps desktop-applications',website:'frontend backend database',backend:'api database',database:'index',internet:'dns router tcp',dns:'resolver',rag:'embeddings vector-database llm', 'cloud-computing':'virtual-machines docker networks', 'machine-learning':'training inference','neural-network':'training backpropagation inference'
}
Object.assign(extra,internals);Object.assign(tree,moreBranches)
const name=id=>extra[id]?.[0]||byId[id].name
function children(id){return tree[id]?.split(' ')||[]}
const visits=new Map()
import {scenario} from './scenarios.js'
import {demo} from './demos.js'
import {needs} from './road.js'
const closeAction=(p,label)=>{const d=make(p,'details');make(d,'summary',label);return d}
let cleanup=()=>{}
export function leave(){cleanup();silence()}
export function studio(l,open,controller,hardware){
 leave()
 const host=document.getElementById('studio'),unit=document.getElementById('unit')
 unit.replaceChildren()
 const all=course(l),spec=scenario(l.id),state=visits.get(l.id)||{sample:0,step:0}
 visits.set(l.id,state)
 const tracing=()=>spec?.steps.length?spec.steps.map(([title,detail])=>[title,l.name,detail]):stages(l,all,state.sample)
 state.trace=tracing()
 const record=l.record
 if(record?.group==='Systems in practice')state.trace=state.trace.slice(1)
 else if(record&&!spec&&!authored(l.id)&&!record.team){
 const verbs=record.map?.split('→').map(s=>s.trim())
 state.trace=state.trace.slice(1).map((r,i)=>[verbs?.[i]||['Observe','Work through','Result','Check the limit'][i],...r.slice(1)])
 }
 if(record?.team&&!spec)state.trace=state.trace.slice(1)

 let timer,player,voiceControl
 const stop=()=>{clearInterval(timer);timer=null;if(player)player.textContent='Play'}
 const intro=make(unit,'article')
 const q=spec?.q||all[0][0][0]
 make(intro,'h2',q)
 const seen=new Set(state.trace.map(r=>r[2].trim()))
 function paragraph(p,s){if(!s||seen.has(s.trim()))return;seen.add(s.trim());make(p,'p',s)}
 const opening=spec?.intro||l.definition
 paragraph(intro,opening)
 if(spec)paragraph(intro,spec.more)
 else if(record?.group==='Systems in practice')paragraph(intro,record.input)
 else if(!record?.map)paragraph(intro,all[2][2][1])
 const base=closeAction(intro,'Terms and prerequisites')
 for(const [heading,body] of all[1]){make(base,'strong',heading);make(base,'p',body)}
 const links=rail(base);for(const id of needs(l.id))button(links,byId[id].name,()=>open(id))
 const visual=make(unit,'div');visual.className='stage-window';visual.hidden=hardware
 if(l.id==='python'){
 const row=rail(visual)
 compiled.examples.forEach((x,k)=>button(row,['Print text','Multiply','Call a function'][k],()=>{state.sample=k;state.step=0;studio(l,open,controller,hardware)},k===state.sample))
 }
 const demoUI=demo(l.id,visual,go,state)
 cleanup=()=>{stop();demoUI.stop?.()}
 const trace=state.trace
 const audio=closeAction(unit,'Listen or read the transcript')
 let show=i=>controller.seek(i)
 if(!hardware){
 const lanes={
 api:['App','Network','Service','Data'],website:['Browser','Network','Server','Store'],
 'web-application':['Browser','Server','Identity','Data'],'mobile-apps':['Phone','Network','Service','Storage'],
 python:['Editor','CPython','System','Output'],
 iot:['Soil','Probe','Chip','Cloud'],networks:['Device','Address','Switch','Peer'],
 internet:['Device','Router','Network','Server'],video:['Source','CDN','Buffer','Screen']
 }[l.id]
 const route={internet:[0,1,2,3,0],api:[0,0,1,2,2,3,2,1,0,0],website:[0,1,0,0,0,0,1,2,2,3,1,0,0],'web-application':[0,0,0,1,2,1,1,3,1,0],'mobile-apps':[0,0,0,0,1,3,2,0],terminal:[0,3,1,2,2,2,3,3,3,3,3,1],python:[0,0,1,1,1,1,1,2,2,2,2,3],iot:[0,1,1,2,2,2,3,3,3,3,2],video:[0,1,1,2,2,2,3,2]}[l.id]
 let pulse,stations
 if(lanes){
 make(visual,'small','Conceptual path · highlighted by step')
 const signal=make(visual,'div');signal.className='signal'
 stations=lanes.map(label=>make(signal,'b',label))
 pulse=make(signal,'i')
 }
 const track=make(visual,'div');track.className='stepway';track.hidden=!!visual.querySelector('.layer-map')
 const card=make(visual,'div');card.className='active-step';card.setAttribute('aria-live','polite')
 const actions=rail(visual)
 const prev=button(actions,'‹ Back one step',()=>go(state.step-1))
 player=button(actions,'Play',()=>timer?stop():go(state.step>=last()?0:state.step,true))
 const next=button(actions,'Step forward ›',()=>go(state.step+1))
 const last=()=>demoUI.limit?.()??trace.length-1
 show=i=>{
 if(i>last()){stop();return}
 state.step=i;const row=trace[i]
 if(lanes){const pos=route?.[i]??Math.round(3*i/Math.max(1,trace.length-1));stations.forEach((b,k)=>b.classList.toggle('now',k===pos));pulse.style.left=(6+pos*29)+'%'}
 card.replaceChildren()
 make(card,'small','STEP '+(i+1)+' / '+trace.length+(row[1]!==l.name?'   ·   '+row[1]:''))
 make(card,'h3',row[0]);make(card,'p',l.id==='terminal'?row[2].replaceAll('Projects',state.target||'Projects'):row[2])
 if(row[5]&&(![0,11].includes(i)||l.id!=='python'))make(card,'pre',row[5])
 if(authored(l.id)&&!spec)make(card,'small',row[3]+'  →  '+row[4])
 Array.from(track.children).forEach((b,k)=>{b.disabled=k>last();b.setAttribute('aria-current',k===i?'step':'false');b.classList.toggle('passed',k<i)})
 const b=track.children[i];track.scrollLeft=b.offsetLeft-track.clientWidth/2+b.offsetWidth/2
 prev.disabled=i===0;next.disabled=i>=last()
 demoUI.draw?.(i,row)
 if(i>=last())stop()
 }
 trace.forEach((r,k)=>button(track,(k+1)+' · '+r[0],()=>go(k)))
 show(state.step)
 }
 function go(i,auto=false){
 stop();voiceControl?.stop();window.speechSynthesis?.cancel();show(i)
 if(auto&&i<(demoUI.limit?.()??trace.length-1)){player.textContent='Pause';timer=setInterval(()=>show(state.step+1),l.id==='api'?1300:3900)}
 }
 const story=trace.map((r,k)=>(k===0?q+' '+opening+' ':k===trace.length-1?'Now look at the result. ':'')+r[0]+'. '+r[2])
 voiceControl=reader(audio,[['Guided explanation',story]],make,i=>{if(i<=(demoUI.limit?.()??trace.length-1))show(i)},stop,()=>demoUI.limit?.()??trace.length-1)
 const related={threads:['processes','scheduling','cpu-cores','machine-code','cache','ram'],terminal:['shell','machine-code','system-calls','file-systems','wsl'],ram:['cache','buses','virtual-memory','ssd','bandwidth']}[l.id]
 if(related){const d=closeAction(unit,'Follow the connections');const row=rail(d);for(const id of related)button(row,byId[id].name,()=>open(id))}
 laboratory(unit,l.id)
 for(const [name,id,path,task] of trials)if(id===l.id){const d=closeAction(unit,"Playground · "+name);make(d,"strong",path);make(d,"p",task);make(d,"p","Compare your two outcomes. Which step explains the difference? "+l.failure)}
 if(chapters[l.id]){
 const reading=make(unit,'article');reading.className='chapter'
 make(reading,'h3',l.id==='laptop'?'How a Laptop Works — From User Input to Hardware Execution':'Under the surface')
 chapters[l.id].forEach(([title,...copy],i)=>{const d=closeAction(reading,title);d.open=i===0;copy.forEach(s=>make(d,'p',s))})
 }
 const article=make(unit,'article')
 if(spec)paragraph(article,spec.end)
 else{
 if(!record&&!authored(l.id))paragraph(article,all[4][0][1])
 paragraph(article,all[5][0][1]);paragraph(article,l.failure)
 }
 if(l.id==='website'){
 make(article,'h3','What changes with a different action?')
 const row=rail(article)
 button(row,'Follow a sign-in request',()=>open('web-application'))
 button(row,'Follow a photo upload',()=>open('mobile-apps'))
 button(row,'Compare a desktop editor',()=>open('desktop-applications'))
 }
 if(l.id==='python'){
 make(article,'h3','When does translation happen?')
 paragraph(article,'Machine code contains instructions for a particular processor. Compilation translates code before a later step uses it. Interpretation follows instructions as the program runs. Build time includes preparing and packaging a program. Compile time is the translation part. The runtime supplies services during execution, such as memory management.')
 paragraph(article,'C, C++, Rust and Go commonly build a native executable ahead of time. Java typically compiles to bytecode for a Java virtual machine, which may compile frequently used parts while running. JavaScript engines can also combine interpretation and compilation. TypeScript tooling usually checks types and emits JavaScript. CPython normally executes its own bytecode. Different implementations can make different choices.')
 }
 if(l.id==='terminal'){const link=make(article,'a','View the command reference by tool and task');link.href='#terminal/reference'}
 if(l.id==='ai'){
 const tree=closeAction(article,'How the AI fields overlap')
 for(const id of ['classical-ai','machine-learning','deep-learning','computer-vision','natural-language-processing','reinforcement-learning','generative-ai','gpt','claude','gemini','grok']){
 const d=closeAction(tree,name(id));make(d,'p',byId[id].definition);button(d,'Follow this lesson',()=>open(id))}
 make(tree,'p','Deep learning is one way to learn from examples. Vision and language describe tasks. Reinforcement learning uses feedback from actions. A single system can combine several of these ideas.')
 }
 if(['machine-learning','training','inference','neural-network','backpropagation'].includes(l.id))experiment(unit,state,make)
 if(children(l.id).length||hardware&&l.parts.length){
 const details=closeAction(unit,'Look inside '+l.name),body=make(details,'div')
 let path=[l.id],isolated=false
 const search=make(details,'input');search.type='search';search.placeholder='Search components';search.setAttribute('aria-label','Search components')
 const matches=rail(details)
 const routes=p=>[p,...(p.length===1&&!children(l.id).length?l.parts.map(x=>x.id):children(p.at(-1))).filter(k=>!p.includes(k)).flatMap(k=>routes([...p,k]))]
 search.oninput=()=>{matches.replaceChildren();const q=search.value.trim().toLowerCase();if(!q)return
 for(const p of routes([l.id]).filter(p=>name(p.at(-1)).toLowerCase().includes(q)).slice(0,9))button(matches,p.map(name).join(' › '),()=>{path=p;isolated=false;draw()})
 if(!matches.children.length)make(matches,'span','No matching component in this diagram.')
 }
 function draw(){
 body.replaceChildren()
 const id=path.at(-1),crumb=rail(body)
 path.forEach((k,i)=>button(crumb,name(k),()=>{path=path.slice(0,i+1);draw()},i===path.length-1))
 const info=extra[id]||[name(id),byId[id].definition,byId[id].example]
 if(path.length>1){
 make(body,'p',info[1]);make(body,'p',info[2])
 const tools=rail(body)
 button(tools,'Listen to this part',()=>{stop();controller.stop();if(!window.speechSynthesis){make(body,'p','Device speech unavailable. The text above is your transcript.');return}
 const u=new SpeechSynthesisUtterance(info.slice(1).join(' '));u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))make(body,'p','Playback unavailable. Read the explanation above.')};window.speechSynthesis.speak(u)})
 button(tools,isolated?'Show branches':'Isolate',()=>{isolated=!isolated;draw()})
 if(byId[id])button(tools,'Open '+name(id),()=>open(id))
 }
 if(!isolated){
 const row=rail(body)
 const keys=children(id).length?children(id):id===l.id?l.parts.map(x=>x.id):[]
 keys.filter(k=>!path.includes(k)).forEach(k=>button(row,name(k)+(children(k).length?' ›':''),()=>{path.push(k);draw()}))
 }
 }
 host.focusPart=id=>{path=[l.id,id];details.open=true;draw();details.scrollIntoView({block:'center'})};draw()
 }
 const match=choices.findIndex(x=>x[1].split(' ').includes(l.id))
 if(match>=0){
 const [topic,ids,question,answer]=choices[match],d=closeAction(unit,'Choosing between alternatives · '+topic)
 make(d,'h3',question);make(d,'p',answer)
 if(match===0){
 make(d,'p','Windows grew around the PC application ecosystem. Microsoft’s NT line supplies the modern core. Linux began as a kernel project by Linus Torvalds. Distributions combine it with different tools. Apple built modern macOS on a Unix foundation derived in part from NeXT, integrating it with Mac hardware.')
 const menu=make(d,'select');menu.setAttribute('aria-label','Comparison dimension')
 matrix.forEach(([label],i)=>make(menu,'option',label).value=i)
 const cells=make(d,'div');cells.className='platforms'
 ;(menu.onchange=()=>{cells.replaceChildren();['Windows','Linux','macOS'].forEach((t,i)=>{const col=make(cells,'div');make(col,'strong',t);make(col,'p',matrix[menu.selectedIndex][i+1])})})()
 }
 const row=rail(d);ids.split(' ').filter(x=>x!==l.id).forEach(k=>button(row,name(k),()=>open(k)))
 }
 const ref=l.record?.source
 if(ref?.startsWith('https://')){const a=make(unit,'a','Further reading');a.href=ref;a.target='_blank';a.rel='noopener'}
}
export {tree,extra}
