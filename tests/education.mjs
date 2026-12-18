import {lessons,byId,catalogue,domains,playground} from '../dist/data.js'
import {bridges} from '../dist/bridges.js'
import {notes} from '../dist/guide.js'
import {paths,routes} from '../dist/paths.js'
import {compute} from '../dist/workbench.js'
import {find,sources,records,families} from '../dist/atlas.js'
import {makeModel} from '../dist/engine.js'
import {foundation} from '../dist/learn.js'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const old=JSON.parse(readFileSync('RELEASE4.json'))
let pass=0,fail=[],rows=[],total=0
function check(label,ok){if(ok)pass++;else fail.push(label)}
const risks=readFileSync('BEGINNER_EXPERIENCE_AUDIT.md','utf8').split('#### ').slice(1)
for(const l of lessons){
 const before=fail.length,steps=paths[l.id]||l.steps,m=makeModel(l),r=l.record
 total+=steps.length
 const tests={
 A:foundation(l)?.length>28,B:find(catalogue,l.name,byId)[0]?.id===l.id,
 C:!!notes[l.id][0],D:l.parts.every(x=>byId[x.id]&&x.id!==l.id),
 E:steps.every(s=>s.note?.length&&s.name?.length),
 F:[l.definition,l.example,l.failure,notes[l.id][2]].every(x=>x.length>10),
 G:steps.every((s,i)=>s.target?m.parts.some(p=>p.name===s.target):m.parts[routes[l.id]?.[i]??i]),
 H:!!l.example,J:notes[l.id][3].length>15,K:!!l.quiz.answers[l.quiz.correct],N:catalogue.some(t=>t.id===l.id)
 }
 for(const [key,value]of Object.entries(tests))check(l.id+' '+key,value)
 const gap=risks.find(x=>x.includes('#lesson/'+l.id+' ·'))?.match(/Missing bridge: \*\*(.+?)\*\*/)?.[1]
 rows.push([l.domain,l.name,steps.map(t=>t.name).join(' → '),gap||r?.base||'intro',bridges[l.id]||r?.method,fail.length===before?'Pass':fail.slice(before).join(', '),r?'Shared process illustration. Needs individual visual and depth review.':'Bridge added. Recheck glossary and transfer with learners.'])
}
for(const l of old.lessons)check('retain '+l.id,byId[l.id]?.model===l.model)
for(const t of old.catalogue)check('topic '+t.topic,catalogue.some(x=>x.topic===t.topic&&x.domain===t.domain))
for(const r of records)check('source '+r.name,sources[r.ref]?.startsWith('https://'))
for(const [q,id]of Object.entries({'ML':'machine-learning','PCA':'principal-component-analysis','KNN':'k-nearest-neighbors','predicting future sales':'linear-regression','detecting fraudulent transactions':'isolation-forest','GPT':'gpt','CNN':'convolutional-neural-network','GPU architecture':'gpu','RAG':'rag','LLM':'llm','quantization':'quantization','SVM':'support-vector-machines'}))check(q,find(catalogue,q,byId)[0]?.id===id)
for(const [id,x,y]of [['linear-regression',50,110],['logistic-regression',3,50],['random-forest',6,28],['decision-trees',5,15],['decision-trees',6,35],['k-nearest-neighbors',3,100],['quantization',10,.8],['embeddings',4,5],['k-means-clustering',6,8],['cpu',2,5]])check(id+' calculation',compute(id,x)[0]===y)
for(const f of readdirSync('dist'))check('identity '+f,!new RegExp('tech'+'verse|vey'+'ra','i').test(readFileSync('dist/'+f,'utf8')))
const result={pass,fail,skipped:0,lessons:lessons.length,steps:total,records:records.length,families:families.length,unpublished:catalogue.filter(x=>!x.id).length,models:new Set(lessons.map(l=>l.model)).size}
console.log(result)
const table=(heads,rs)=>[heads,heads.map(()=> '---'),...rs].map(a=>'|'+a.join('|')+'|').join('\n')
writeFileSync('COVERAGE.md','# Cortex • Educational coverage\n\n18 December 2026. Per-row structural checks A introduction present, B exact-name entry, C title present, D linked targets, E named captions, F core explanation fields, G scene mapping, H example present, J limitation present, K valid quiz key, N catalogue membership. These checks do not certify comprehension. I accuracy and L accessibility need separate review. M branding is checked file by file. Evidence: tests/education.mjs and tests/validate.mjs.\n\n'+JSON.stringify(result)+'\n\n'+table(['Domain','Topic','Subtopics','Original barrier or parent','New bridge or method','Structural checks','Remaining'],rows)+'\n\n## Current gaps by domain\n\n'+domains.map(d=>'### '+d.name+'\n\n'+catalogue.filter(t=>t.domain===d.id&&!t.id).map(t=>t.topic).join(' · ')).join('\n\n')+'\n\n## Source registry\n\n'+records.map(r=>'- '+r.name+' — '+sources[r.ref]).join('\n'))
if(fail.length)process.exitCode=1
