import {lessons,byId,catalogue,playground} from '../dist/data.js'
import {course,levels} from '../dist/course.js'
import {needs} from '../dist/road.js'
import {chapters} from '../dist/chapters.js'
import {tree,extra} from '../dist/studio.js'
import {bindings,labs} from '../dist/laboratory.js'
import {trials} from '../dist/playground.js'
import {readFileSync,writeFileSync} from 'node:fs'
const rows=[],scope=JSON.parse(readFileSync('curriculum/scope.json'))
const norm=s=>' '+s.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()+' '
const sources=lessons.map(l=>[l.id,norm([l.name,l.definition,l.depth,l.example,l.failure,...course(l).flat(2),...(chapters[l.id]||[]).flat()].join(' '))])
function add(path,id,evidence,gap,action,verification='Pending'){
 const l=byId[id]
 rows.push([path,l?(needs(id).join(', ')||'Entry'): 'Map prerequisites',evidence,gap,'D',action,l?.model||'Design trace',bindings[id]?.join(', ')||trials.find(x=>x[1]===id)?.[0]||'Design comparison',l?'Partial':'Open',verification])
}
for(const [section,items] of Object.entries(scope)){
 add(section,null,'Scope','Child review','Verify acceptance')
 for(const item of items){
 const match=lessons.find(l=>norm(l.name)===norm(item))?.id||sources.find(([,body])=>body.includes(norm(item)))?.[0]
 add(section+' / '+item,match,match?'Candidate '+match:'Unmapped',match?'Depth unverified':'No exact match',match?'Check in context':'Locate or author')
 }
}
for(const {topic,domain,id} of catalogue)add(domain+' / '+topic,id,id||'Catalogue only',id?'Descendants':'Lesson','Review prerequisites and author gaps')
function descend(path,id,seen,owner){
 if(seen.has(id))return
 const next=new Set(seen).add(id)
 for(const child of tree[id]?.split(' ')||[]){
 const name=extra[child]?.[0]||byId[child]?.name||child
 add(path+' / '+name,byId[child]?child:owner,child,'Interaction and failure','Trace component')
 descend(path+' / '+name,child,next,byId[child]?child:owner)
 }
}
for(const l of lessons){
 const {id,name}=l
 descend(name,id,new Set(),id)
 for(const p of l.parts)add(name+' / Parts / '+p.name,id,p.id||name,'Role and connection','Trace data')
 course(l).forEach((stage,i)=>stage.forEach(([title,...copy])=>{
 const text=copy.join(' '),terms=[...new Set(text.match(/\b[A-Z]{2,}\b/g)||[])]
 add(name+' / '+levels[i]+' / '+title,id,id+' · '+text.length+' chars',terms.length?'Check '+terms.join(', '):'Check transfer',text.length<120?'Review short explanation':'Review assumptions')
 }))
 for(const [title] of chapters[id]||[])add(name+' / '+title,id,'Chapter','Terminology review','Test explanation')
 for(const k of bindings[id]||[])add(name+' / '+labs[k][0],id,k,'Model limitations','Predict then compare',k==='ram'?'Browser dual/single, review open':'Bounds tested, review open')
}
for(const [task,id] of [...trials,...playground])add('Playground / '+task,id,id||'Plan','Hands-on validation','Reproduce exercise')
const table=['Hierarchy','Prerequisites','Evidence','Missing or unchecked','Depth','Improvement','Visual','Experiment','Status','Verification']
for(let i=0;i<rows.length;i+=1500)writeFileSync('curriculum/Depth-'+(1+i/1500)+'.tsv',[table,...rows.slice(i,i+1500)].map(r=>r.join('\t').replace(/[\r\n]/g,' ')).join('\n')+'\n')
console.log(rows.length,'review rows;',rows.filter(r=>r[2]==='Unmapped').length,'scope entries without exact matches')
