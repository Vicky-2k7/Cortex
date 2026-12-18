import {chapters} from './chapters.js'
import {lessonsByExample} from './scenarios.js'
import {stages} from './traces.js'
import {lessons,byId} from './data.js'
import {course} from './course.js'
const plan=[
 ['Computer fundamentals','computer-fundamentals input-output bits binary bytes hexadecimal logic-gates instructions files folders'],
 ['Computer hardware','laptop keyboard motherboard cpu registers alu cache cpu-cores clock-speed threads ram ssd gpu battery cooling transistor semiconductor chip-fabrication processor-families instruction-sets 32-bit 64-bit high-performance-computing cuda game'],
 ['Operating systems','operating-systems kernels processes scheduling memory-management virtual-memory file-systems drivers system-calls windows linux macos dual-boot'],
 ['Developer tools & command lines','gui cli terminal shell powershell wsl environment-variables shell-scripting'],
 ['Programming fundamentals','programming-languages compiler interpreter python java javascript typescript data-structures algorithms'],
 ['Software development ecosystem','package-managers pip npm git github open-source unit-testing'],
 ['Networking & internet','networks switch router internet dns tcp api video'],
 ['Websites & applications','software-architecture website frontend backend node-js web-application mobile-apps desktop-applications'],
 ['Data & databases','database sqlite postgresql mysql mongodb redis data-engineering data-science'],
 ['Cloud & infrastructure','virtual-machines cloud-computing deployment docker docker-compose kubernetes distributed-systems devops monitoring'],
 ['Artificial intelligence','ai classical-ai machine-learning supervised-learning unsupervised-learning training inference neural-network backpropagation deep-learning computer-vision natural-language-processing'],
 ['Generative AI','generative-ai llm embeddings attention transformer gpt claude gemini grok llama vector-database rag fine-tuning ai-agents agentic-ai assistant multimodal-ai image-generation video-generation audio-generation text-to-speech embedding-models llmops'],
 ['Cybersecurity','authentication encryption firewall'],
 ['Connected & emerging technology','sensors microcontrollers embedded-systems iot robotics blockchain quantum']
]
export const units=plan.map(([title,s])=>({title,ids:s.split(' ').filter(k=>byId[k])}))
for(const l of lessons)if(!units.some(u=>u.ids.includes(l.id))){
 if(l.record?.group==='Systems in practice'){units.find(u=>u.ids.includes(l.record.base)).ids.push(l.id);continue}
 const family=l.record?.team||/language model|generative|diffusion/i.test(l.record?.group||'')
 units[family?11:10].ids.push(l.id)
}
export const order=units.flatMap(u=>u.ids)
export const stage=id=>units.findIndex(u=>u.ids.includes(id))
const deps={cpu:['motherboard','instructions'],wsl:['windows','linux','terminal','shell'],api:['internet','programming-languages'],terminal:['gui','cli'],python:['programming-languages','interpreter'],git:['files','folders'],github:['git'],website:['dns','internet'],backend:['frontend','api'],rag:['llm','embeddings','vector-database'],gpt:['llm','transformer'],transformer:['attention'],iot:['sensors','microcontrollers'],training:['machine-learning'],'neural-network':['machine-learning'],docker:['operating-systems'],'docker-compose':['docker'],kubernetes:['docker'],video:['internet','dns'],'operating-systems':['cpu','ram'],linux:['kernels'],cache:['cpu'],pip:['python','package-managers'],npm:['javascript','package-managers'],monitoring:['deployment']}
export function needs(id){
 if(byId[id]?.record?.group==="Systems in practice")return [byId[id].record.base]
 const group=units[stage(id)],first=group.ids[0]
 if(deps[id])return deps[id].filter(x=>byId[x])
 if(id!==first)return [first]
 return ({laptop:['computer-fundamentals'],gui:['operating-systems'],'programming-languages':['instructions'],'package-managers':['programming-languages'],networks:['computer-fundamentals'],'software-architecture':['programming-languages'],database:['files'],'virtual-machines':['operating-systems'],ai:['computer-fundamentals'],'generative-ai':['neural-network'],authentication:['networks'],sensors:['input-output']})[id]||[]
}
const aliases={wsl:'Windows Subsystem for Linux Bash Windows Linux terminal shell',cpu:'central processing unit processor',gpu:'graphics processing unit',ram:'random access memory',api:'application programming interface weather hyderabad',iot:'internet of things smart watering',video:'video streaming YouTube buffering',rag:'retrieval augmented generation ask your PDF',llm:'large language model',gpt:'generative pre trained transformer',cli:'command line interface',gui:'graphical user interface','operating-systems':'OS',git:'version control branches commits',terminal:'command prompt console mkdir',ai:'artificial intelligence','machine-learning':'ML','deep-learning':'DL'}
const full=new Map(lessons.map(l=>[l.id,[l.name,l.search,...(chapters[l.id]||[]).flat(),lessonsByExample[l.id],...stages(l,course(l),0).flat(),aliases[l.id],l.definition,l.example,l.failure,...course(l).flat(2)].join(' ').toLowerCase()]))
export function lookup(q){
 const words=q.trim().toLowerCase().split(/\s+/)
 return order.filter(k=>words.every(w=>full.get(k).includes(w))).sort((a,b)=>score(b)-score(a))
 function score(k){const t=byId[k].name.toLowerCase(),s=words.join(' ');return t===s||k===s?5:t.startsWith(s)?4:aliases[k]?.toLowerCase().includes(s)?3:t.includes(s)?2:0}
}
export function nextLesson(done,id){
 const pending=order.filter(k=>!done.includes(k))
 return pending.find(k=>order.indexOf(k)>order.indexOf(id)&&needs(k).every(x=>done.includes(x)))||pending[0]
}
export function roadmap(host,done,last,open,library){
 host.replaceChildren()
 function add(p,tag,text,fn){const e=document.createElement(tag);e.textContent=text;if(fn)e.onclick=fn;p.append(e);return e}
 const start=last&&byId[last]&&!done.includes(last)?last:order.find(k=>!done.includes(k))
 const hero=add(host,'section','');hero.className='routeHero'
 add(hero,'small','CORTEX   /   LEARNING ROADMAP')
 add(hero,'h1',start?'How technology works':'All lessons completed')
 add(hero,'p','Follow the stages in order or look up a technology whenever you need it.')
 const action=add(hero,'div','')
 if(start)add(action,'button',(last?'Continue · ':'Begin · ')+byId[start].name,()=>open(start))
 add(action,'button','Search encyclopedia',library)
 const pct=Number((100*done.length/order.length).toFixed(1))
 add(hero,'strong',done.length+' / '+order.length+' lessons   ·   '+pct+'%')
 const bar=add(hero,'progress','');bar.max=order.length;bar.value=done.length;bar.setAttribute('aria-label','Overall progress')
 units.forEach(({title,ids},i)=>{
 const d=add(host,'details','');d.className='roadStage';d.open=ids.includes(start)
 const s=add(d,'summary','');add(s,'small',String(i+1).padStart(2,'0'));add(s,'strong',title);add(s,'span',ids.filter(k=>done.includes(k)).length+' / '+ids.length)

 for(const id of ids){
 const group=({ 'package-managers':'Packages and dependencies',git:'Version control and collaboration','open-source':'Software licensing','unit-testing':'Software quality',monitoring:'Operations'})[id]
 if(group)add(d,'h3',group)
 const b=add(d,'button','',()=>open(id));b.className='roadLesson'
 if(id===start)b.setAttribute('aria-current','step')
 add(b,'span',(done.includes(id)?'✓ ':id===start?'▶ ':'')+byId[id].name)
 const before=needs(id);add(b,'small',before.length?'Builds on '+before.map(k=>byId[k].name).join(' · '):'No prior knowledge needed')
 }
 })
}
