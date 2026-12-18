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
 'operating-systems':'kernel file-systems driver',kernels:'processes scheduling drivers',windows:'kernels processes drivers',macos:'kernels processes drivers',kernel:'scheduling virtual-memory system-calls',linux:'kernel shell file-systems',python:'tokenizer compiler interpreter operating-systems',gpt:'tokenizer embeddings transformer output',transformer:'attention',llm:'tokenizer embeddings transformer output','web-application':'frontend backend authentication database','desktop-applications':'gui processes file-systems','software-architecture':'web-application mobile-apps desktop-applications',website:'frontend backend database',backend:'api database',database:'index',internet:'dns router tcp',dns:'resolver',rag:'embeddings vector-database llm', 'cloud-computing':'virtual-machines docker networks', 'machine-learning':'training inference','neural-network':'training backpropagation inference'
}
const name=id=>extra[id]?.[0]||byId[id].name
function children(id){return tree[id]?.split(' ')||[]}
const visits=new Map()
export function studio(l,open,controller){
 silence()
 const host=document.getElementById('studio');host.replaceChildren()
 const all=course(l),state=visits.get(l.id)||{step:0,path:[l.id],sample:0,mode:0,view:0}
 visits.set(l.id,state)
 const nav=rail(host),body=make(host,'div');body.className='studio-body'
 const tabs=['Walkthrough','Explore parts','Compare','Listen']
 const switchView=(n,voice=0)=>{
 silence();controller.stop();state.view=n;body.replaceChildren()
 ;[...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 const trace=stages(l,all,state.sample)
 if(n===0)walk(trace)
 if(n===1)parts()
 if(n===2)compare()
 if(n===3){
 const id=state.path.at(-1),focus=extra[id]||[name(id),byId[id].definition,byId[id].example]
 const step=trace[state.step]
 const sets=[['Quick overview',[all[0][0][0],l.definition,l.example]],['Complete lesson',[all[0][0][0],...all[1].map(c=>c[1]),...all[2].map(c=>c[1]),...trace.map(s=>s[0]+'. '+s[2]),...all[4].map(c=>c.join('. ')),...all[5].map(c=>c.join('. '))]],['Guided walkthrough',trace.map(s=>s[0]+'. '+s[2])],['Selected component · '+focus[0],[focus.join(' ').replace(focus[0]+' ',focus[0]+'. ')]],['Current step · '+step[0],[step[0]+'. '+step[2]]],['Selected level',all[+document.getElementById('unit').dataset.level].map(c=>c.join('. '))]]
 reader(body,sets,make);const menu=body.querySelector('select');menu.selectedIndex=voice;menu.onchange()
 }
 }
 tabs.forEach((t,i)=>button(nav,t,()=>switchView(i)))
 function walk(trace){
 const depth=+document.getElementById('unit').dataset.level
 const intro=make(body,'details')
 make(intro,'summary','New to '+l.name+'? Start here')
 make(intro,'p',l.definition)
 for(const [title,detail] of all[1]){const item=make(intro,'details');make(item,'summary',title);make(item,'p',detail)}
 if(depth===0&&l.id==='gpt')make(body,'p','GPT means Generative Pre-trained Transformer. The first six stops explain each word before you follow a question through the model.')
 make(body,'h3',({python:'What happens when you press Run?',gpt:'How could a language model answer “Why is the sky blue?”',website:'How does a product page reach your screen?','mobile-apps':'How does a photo reach a friend?','machine-learning':'Can a machine learn the price of a notebook?'})[l.id]||all[0][0][0])
 if(l.id==='python'){
 make(body,'small','CPython '+compiled.version+' · Precomputed examples · Select a program')
 const row=rail(body)
 compiled.examples.forEach((x,k)=>button(row,['Print text','Multiply','Call a function'][k],()=>{state.sample=k;state.step=0;switchView(0)},k===state.sample))
 }
 const panel=make(body,'div');panel.className='trace-panel'
 const line=make(panel,'div');line.className='trace-line'
 const info=make(panel,'div');info.className='trace-info'
 function draw(i){
 state.step=i;info.replaceChildren()
 const [title,part,note,input,output,code]=trace[i]
 ;[...line.children].forEach((b,k)=>{b.setAttribute('aria-current',k===i?'step':'false')})
 make(info,'small',String(i+1).padStart(2,'0')+' / '+trace.length+'   ·   '+part)
 make(info,'h3',title)
 make(info,'p',note)
 if(depth>=2&&!authored(l.id)&&all[3][i]){const detail=all[2][2][1];if(note!==detail)make(info,'p',detail)}
 if(depth===5){const d=make(info,'details');d.open=true;make(d,'summary','Engineering trade-off');make(d,'p',all[5][1][1]);make(d,'p',l.failure)}
 if(code)make(info,'pre',code)
 const io=make(info,'div');io.className='io'
 make(io,'span',(authored(l.id)?'Input · ':'From · ')+input)
 make(io,'span',(authored(l.id)?'Output · ':'Next · ')+output)
 const row=rail(info)
 button(row,'‹ Previous',()=>go(i-1)).disabled=!i
 button(row,'Next step ›',()=>go(i+1)).disabled=i===trace.length-1
 button(row,'Listen to step',()=>switchView(3,4))
 if(i===trace.length-1){
 const d=make(info,'details');make(d,'summary','Check yourself · '+l.quiz.q)
 const out=make(d,'p')
 l.quiz.answers.forEach((a,j)=>button(d,a,()=>{out.textContent=(j===l.quiz.correct?'Correct. ':'Try again. ')+l.quiz.feedback}))
 }
 }
 function go(i){draw(i);const b=line.children[i];line.scrollTop=b.offsetTop-line.offsetTop-45;line.scrollLeft=b.offsetLeft-line.offsetLeft-30}
 trace.forEach((s,k)=>button(line,(k+1)+'  '+s[0],()=>go(k)))
 go(state.step)
 if(["machine-learning","neural-network","training","inference","backpropagation"].includes(l.id))experiment(body,state,make)
 }
 function parts(){
 const history=state.history??=[]
 const path=state.path,id=path.at(-1)
 function jump(p){history.push(path);state.path=p;state.solo=false;switchView(1)}
 const crumbs=rail(body)
 path.forEach((key,i)=>button(crumbs,name(key),()=>jump(path.slice(0,i+1)),i===path.length-1))
 const row=rail(body)
 button(row,'Back',()=>{state.path=history.pop();state.solo=false;switchView(1)}).disabled=!history.length
 button(row,'Parent',()=>jump(path.slice(0,-1))).disabled=path.length===1
 button(row,'Reset',()=>jump([l.id]))
 button(row,state.solo?'Show branches':'Isolate',()=>{state.solo=!state.solo;switchView(1)})
 button(row,state.mode?'Foundation':'Engineering',()=>{state.mode=1-state.mode;switchView(1)})
 const e=extra[id],a=byId[id]
 make(body,'h3',name(id))
 make(body,'p',e?e[1]:a.definition)
 make(body,'p',e?e[2]:state.mode?a.depth[2]+' '+a.failure:a.example)
 const actions=rail(body)
 button(actions,'Listen to component',()=>switchView(3,3))
 if(a&&id!==l.id)button(actions,'Open lesson',()=>open(id))
 if(state.solo)return
 const links=children(id)
 if(links.length){
 make(body,'small','EXPLORE INSIDE · simplified functional relationships')
 const branches=rail(body);branches.classList.add('branches')
 links.forEach(key=>button(branches,name(key)+(children(key).length?'  ›':''),()=>jump([...path,key])))
 }else if(a){
 make(body,'small','PROCESS · choose a stage')
 const row=rail(body)
 stages(a,course(a),0).forEach(([title],i)=>button(row,title,()=>{if(id===l.id){state.step=i;switchView(0)}else{visits.set(id,{...(visits.get(id)||{path:[id],sample:0,mode:0}),view:0,step:i});open(id)}}))
 }
 const search=make(body,'input');search.type='search';search.placeholder='Find a part or related lesson';search.setAttribute('aria-label',search.placeholder)
 const results=rail(body)
 function filter(){
 results.replaceChildren()
 const q=search.value.trim().toLowerCase()
 const collect=p=>[p,...children(p.at(-1)).flatMap(key=>collect([...p,key]))]
 if(q)for(const p of collect([l.id]).filter(p=>name(p.at(-1)).toLowerCase().includes(q)).slice(0,6))button(results,p.map(name).join(' › '),()=>jump(p))
 const keys=q?Object.keys(byId):compiled.graph[l.id]
 for(const k of keys.filter(k=>k!==id&&name(k).toLowerCase().includes(q)).slice(0,5))button(results,'Lesson · '+name(k),()=>open(k))
 if(!results.childElementCount)make(results,'p','No matches. Try a shorter name.')
 }
 search.oninput=filter;filter()
 }
 function compare(){
 make(body,'h3','When would you use '+l.name+'?')
 make(body,'p',l.example)
 make(body,'p','Watch for this · '+l.failure)
 make(body,'small','PRACTICE DECISION')
 const select=make(body,'select');select.setAttribute('aria-label','Decision scenario')
 choices.forEach(([title],k)=>make(select,'option',title).value=k)
 select.selectedIndex=state.choice??((i)=>i>=0?i:({hardware:3,ai:6,software:2,web:9,cloud:11,data:8,engineering:19,emerging:16})[l.domain]??0)(choices.findIndex(x=>x[1].split(' ').includes(l.id)))
 const area=make(body,'div')
 function draw(){
 area.replaceChildren();const k=state.choice=select.selectedIndex
 const [,ids,q,answer]=choices[k];make(area,'h3',q)
 const reveal=make(area,'details');make(reveal,'summary','Decide first, then compare your reasoning');make(reveal,'p',answer)
 const links=rail(area)
 ids.split(' ').filter(x=>x!==l.id).forEach(x=>button(links,name(x),()=>open(x)))
 if(!k){
 const dimension=make(area,'select');dimension.setAttribute('aria-label','Comparison dimension')
 matrix.forEach(([t],i)=>make(dimension,'option',t).value=i)
 const cells=make(area,'div');cells.className='platforms'
 function show(){cells.replaceChildren();['Windows','Linux','macOS'].forEach((x,i)=>{const col=make(cells,'div');make(col,'strong',x);make(col,'p',matrix[dimension.selectedIndex][i+1])})}
 dimension.onchange=show;show()
 for(const [t,url] of [['WSL guide','https://learn.microsoft.com/windows/wsl/about'],['Mac app security','https://support.apple.com/en-in/guide/deployment/dep323ab8aa3/web'],['PyTorch compatibility','https://docs.pytorch.org/get-started/']]){
 const a=make(area,'a',t);a.href=url;a.target='_blank';a.rel='noopener'}
 }
 }
 select.onchange=draw;draw()
 }
 host.focusPart=key=>{if(!byId[key])return;state.path=[l.id,key];state.solo=false;switchView(1);host.scrollIntoView({block:'start'})}
 host.refreshVoice=()=>{if(state.view===3)switchView(3,5);else if(state.view===0)switchView(0)}
 host.openWalk=()=>switchView(0)
 switchView(state.view)
}
