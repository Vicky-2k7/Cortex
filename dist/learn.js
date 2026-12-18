import {bench} from './workbench.js'
import {bridges} from './bridges.js'
import {sources,records} from './atlas.js'
import {byId,lessons} from './data.js'
import {notes} from './guide.js'
import {paths} from './paths.js'
const $=id=>document.getElementById(id)
function elem(parent,tag,text,action){const e=document.createElement(tag);e.textContent=text;if(action)e.onclick=action;parent.append(e);return e}
const contrasts=[
'Architecture is the plan for a calculation. A trained model is a working instance with numbers learned from examples.',
'A family is a line of related models. A version names a particular release. Capabilities change between versions.',
'A base model learns broad patterns. Instruction tuning adds practice following requests.',
'A reasoning variant spends effort on intermediate steps. A general assistant handles many tasks. Both can make mistakes.',
'An embedding model gives coordinates for comparison. A generative model produces new content.',
'A text model handles writing. A multimodal system can also work with inputs such as images or sound.',
'A foundation model supports many later uses. A specialist focuses on a narrower task.',
'Open weights means trained numbers can be obtained under stated terms. Open source involves broader rights and materials. Check the exact license.',
'A model makes predictions. An app adds controls, memory, tools and rules.',
'An API is the agreed way a program asks for a service. Using a model through an API does not give you its weights.'
]
export function foundation(l){
 if(l.record?.question)return l.record.map+' · '+l.record.method
 if(bridges[l.id])return bridges[l.id]
 if(l.record.team)return 'A model is software with learned numbers called weights. A family groups related releases. A token is one piece of input. An encoder reads pieces into numbers. A decoder can write new pieces. Here B after a size means billion parameters, the learned numbers.'
 if(l.record.group==='Data stores')return 'A record is one saved item. A key is a name or number used to find it. A table has rows for items and columns for details. SQL means Structured Query Language, a way of asking about stored records.'
 if(l.record.group==='Inside a computer')return 'Hardware means physical parts. A processor is a chip that follows small instructions. A core is one worker inside it. Software is a set of instructions for a task.'
 if(l.domain==='ai')return 'Data means examples such as photos or rows in a table. A feature is one clue, such as size. A label is an answer. Training adjusts a rule called a model. A prediction is its guess on a new example. Classification picks a group. Regression estimates a number.'
 return l.record.input
}
export function learning(l,open,controller){
 const r=l.record,home=$('lessonStart'),zone=$('study'),steps=paths[l.id]||l.steps
 home.replaceChildren();zone.replaceChildren()
 elem(home,'strong',r?.group||'Start here');elem(home,'span',foundation(l))
 if(l.id==='rag')elem(home,'small','First prepare the notes, then ask a question. On narrow screens the model labels follow the current step.')
 const jump=elem(home,'button','Study tools',()=>zone.scrollIntoView({block:'start'}))
 if(r?.team)elem(home,'small',r.team+' · '+r.version+' · '+r.io)
 bench(l,zone);elem(zone,'h2','Test your understanding')
 const cards=[['What problem does it solve?',notes[l.id][2]],['Can you trace the process?',steps.map(a=>a.note).join(' → ')],['When would you choose differently?',notes[l.id][3]]]
 let index=0,back=false
 const face=elem(zone,'button','',()=>{back=!back;paint()});face.className='flip'
 function paint(){face.textContent=(index+1)+' / 3   ·   '+(back?'Answer':'Tap to reveal')+'\n'+cards[index][+back]}
 paint();elem(zone,'button','Previous card',()=>{index=(index+2)%3;back=false;paint()});elem(zone,'button','Next card',()=>{index=(index+1)%3;back=false;paint()})
 const d=elem(zone,'details','');elem(d,'summary','Explain it back · check your explanation')
 for(let x of [notes[l.id][1],notes[l.id][2],steps.map(s=>s.name).join(' → '),l.example,notes[l.id][3]])elem(d,'p',x)
 if(l.domain==='ai'||r?.team){let def=elem(zone,'details','');elem(def,'summary','Ten distinctions that matter in AI');for(let item of contrasts)elem(def,'p',item)}
 if(r){const link=elem(zone,'a',r.team?'Release source':'Background reading');link.href=sources[r.ref];link.target='_blank';link.rel='noreferrer';elem(zone,'small','Reference register · 18 Dec 2026 · '+(r.team?'Illustrative version history, not a live availability list.':'Some readings cover the field as a whole.'))}
 elem(zone,'h2','Compare two approaches')
 const select=elem(zone,'select','');select.setAttribute('aria-label','Choose comparison topic')
 const list=lessons.filter(x=>x.id!==l.id).sort((a,b)=>Number(b.record?.group===r?.group&&!!r)-Number(a.record?.group===r?.group&&!!r)||Number(l.parts.some(x=>x.id===b.id))-Number(l.parts.some(x=>x.id===a.id)))
 list.forEach(x=>select.add(new Option(x.name,x.id)))
 const compare=elem(zone,'div','');compare.className='versus'
 function draw(){compare.replaceChildren();for(let x of [l,byId[select.value]]){const cell=elem(compare,'div','');elem(cell,'strong',x.name);elem(cell,'p',x.definition);elem(cell,'p',x.record?.io||x.example);elem(cell,'small',notes[x.id][3]);if(x!==l)elem(cell,'button','Open '+x.name,()=>open(x.id))}}
 select.onchange=draw;draw()
 const next=records.filter(x=>x.base===l.id||x.group===r?.group).filter(x=>x.id!==l.id)
 if(next.length){elem(zone,'h2','Explore this branch');for(let x of next)elem(zone,'button',x.name,()=>open(x.id))}
}
export function curriculum(open){
 const host=$('paths');const tracks=[['From keyboard to project','terminal shell cli linux powershell wsl environment-variables shell-scripting package-managers node-js npm pip git github open-source unit-testing monitoring'],['First computer','laptop binary logic-gates transistor cpu ram ssd operating-systems'],['Making an app','programming-languages frontend backend api database git deployment'],['Follow a message','networks switch router internet dns tcp website firewall'],['From examples to AI','ai machine-learning supervised-learning decision-trees random-forest deep-learning neural-network training inference'],['Language systems','llm attention transformer embeddings vector-database rag assistant'],['Three everyday journeys','video game assistant']]
 for(const [name,ids] of tracks){let d=elem(host,'details','');elem(d,'summary',name);ids.split(' ').forEach((id,i)=>elem(d,'button',(i+1)+' · '+byId[id].name,()=>open(id)))}
 const groups=[...new Set(records.map(x=>x.group))]
 for(let group of groups){let d=elem(host,'details','');elem(d,'summary',group);records.filter(x=>x.group===group).forEach(x=>elem(d,'button',x.name,()=>open(x.id)))}
}
