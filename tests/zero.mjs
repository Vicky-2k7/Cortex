import {lessons,byId,catalogue} from '../dist/data.js'
import {course} from '../dist/course.js'
import {chain,roots} from '../dist/roots.js'
import {words,termsFor} from '../dist/tutor.js'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
let rows=[],count=0,cards=0,openings=new Set(),unknown=new Set()
function test(value,message){assert(value,message);count++}
for(const l of lessons){
 const id=l.id,key='#lesson/'+id,isolated=byId[key.slice(8)],levels=course(isolated),seq=chain(l),[q,map]=levels[0][0]
 test(isolated===l&&catalogue.some(x=>x.id===id),id)
 test(!openings.has(q)&&q.endsWith('?'),q);openings.add(q)
 test(map.split('→').length>=3,id+' trace')
 test(levels.length===6&&levels.every(x=>x.length),id+' levels')
 test(seq[0]==='computer'&&seq[1]==='data'&&seq.every((k,i)=>roots[k].needs.every(x=>seq.slice(0,i).includes(x))),id+' sequence')
 test(levels[3].length>=2&&levels[4][1][1].length>10&&levels[5][1][1].length>10,id+' practice')
 const flags=new Set()
 for(const [h,p] of levels.flat()){
 test(h?.trim()&&p?.trim()&&!p.includes('undefined'),id+' '+h)
 cards++
 for(const tag of ((h+' '+p).match(/\b[A-Z]{2,}\b/g)||[]))if(!words[tag]){unknown.add(tag);flags.add(tag)}
 }
 rows.push([key,l.domain,q,seq.join(' → '),levels.map(x=>x.length).join(' / '),flags.size?[...flags].join(', '):'—',levels[4][1][1]])
}
for(const [id,order] of Object.entries({llm:'ai ml model language large tokens vector embed networks attention transform train weights generate truth',rag:'model language source retrieve chunks vector embed search context generate',kubernetes:'chip memory os server box',cuda:'chip memory graphics',api:'net server',quantum:'bit quantum'})){
 const seq=chain(byId[id])
 let prev=-1
 for(const k of order.split(' ')){test(seq.indexOf(k)>prev,id+' '+k);prev=seq.indexOf(k)}
}
for(const [k,v]of Object.entries(words))test(v.length>10&&termsFor(k).some(([w])=>w===k),k)
console.log({count,cards,roots:Object.keys(roots).length,unknown})
writeFileSync('ZERO.md','# Independent entry matrix\n\n'+count+' automated assertions across '+cards+' card placements. Shared explanations recur across lessons. '+Object.keys(roots).length+' prerequisite entries and '+Object.keys(words).length+' dictionary entries. Each row passed route lookup, distinct opening question, three-part trace, six populated levels, declared dependency order, challenge and text checks. Order is checked against extra learning milestones for LLM, RAG, Kubernetes, CUDA, API and quantum computing. Vocabulary flags are uppercase strings without standalone dictionary keys, including product names or words expanded in the text. A blank flag column does not rule out jargon. Last column records the misconception or challenge to check with a learner. All rows still need human assessment.\n\n|Route|Domain|Entry question|Local prerequisites|Cards 0–5|Review terms|Transfer check|\n|---|---|---|---|---|---|---|\n'+rows.map(row=>'|'+row.join('|')+'|').join('\n')+'\n')
