import assert from 'node:assert/strict';
import {domains,lessons,catalogue,byId,domainById} from '../dist/data.js';
import {makeModel} from '../dist/engine.js';
const ids=new Set();
for(const lesson of lessons) {
 assert(!ids.has(lesson.id), 'duplicate lesson '+lesson.id);ids.add(lesson.id);
 assert(domainById[lesson.domain]);assert.equal(lesson.depth.length,3);assert(lesson.depth.every(t=>typeof t==='string'&&t.length>20));
 assert(lesson.definition&&lesson.example&&lesson.failure);assert(lesson.parts.every(p=>byId[p.id]));
 assert(lesson.quiz.correct>=0&&lesson.quiz.correct<lesson.quiz.answers.length);
 assert(catalogue.some(t=>t.id===lesson.id));
 const model=makeModel(lesson);assert(model.parts.length);assert(model.fit>0);
 assert(model.parts.every(p=>p.pos.length===3&&p.spread.length===3&&p.shapes.length&&(!p.id||byId[p.id])));
 for (const [a,b] of model.links) assert(model.parts[a]&&model.parts[b]);
}
assert(catalogue.every(x=>domainById[x.domain]&&(!x.id||byId[x.id])));
assert(domains.length===9);
console.log('PASS:',lessons.length,'lessons with valid scene geometry and links;',catalogue.length,'catalogue entries;',domains.length,'domains.');
import {paths,routes} from '../dist/paths.js'
import {Clock,drag,bindCamera} from '../dist/motion.js'
import {Scene} from '../dist/engine.js'
import {readFileSync} from 'node:fs'
for(const l of lessons){
 const m=makeModel(l), seq=paths[l.id]||l.steps
 assert(seq.length>1)
 seq.forEach((step,i)=>{
 const target=step.target?m.parts.findIndex(p=>p.name===step.target):routes[l.id]?.[i]??i
 assert(m.parts[target]&&step.note&&step.name,l.id)
 })
 const clock=new Clock(()=>{})
 clock.load(seq.length);clock.seek(0,true);clock.advance(1);clock.run=false;clock.advance(10);assert.equal(clock.phase,.2)
 clock.run=true;clock.rate=2;for(let i=0;i<seq.length;i++)clock.advance(2.5)
 assert.equal(clock.i,seq.length-1);assert(!clock.run)
}
for(const [dx,dy] of [[40,0],[-40,0],[0,-40],[0,40]]){
 const [yaw,pitch]=drag(0,0,dx,dy), q=Scene.prototype.project.call({yaw,pitch,center:[0,0,0],scale:1,w:0,h:0},[0,0,1])
 assert(q.x*dx+q.y*dy>0)
}
const c={setPointerCapture(){}},s={canvas:c,aim:1,setZoom(z){this.aim=z}}
bindCamera(s)
const event=(pointerId,clientX)=>({pointerId,clientX,clientY:20,timeStamp:20})
c.onpointerdown(event(1,0));c.onpointerdown(event(2,100));c.onpointermove(event(2,150));assert.equal(s.aim,1.5)
assert(!/https?:|localhost|127\.0\.0\.1|vercel\.app|chatgpt\.site/i.test(readFileSync('README.md','utf8')))
console.log('PASS: scene targets, transport timing, four drag directions, two-pointer pinch, README link audit')
console.log('Ready catalogue rows',catalogue.filter(x=>x.id).length)
import {notes} from '../dist/guide.js'
import {sample,compute,sequence} from '../dist/retrieval.js'
assert.equal(sequence.length,13)
for(const l of lessons){
 assert.equal(notes[l.id].length,4,l.id)
 assert(notes[l.id].every(s=>s.trim().length>2))
 assert(l.steps||paths[l.id])
}
for(const mode of ['With RAG','Missing','Without RAG','Outdated','Irrelevant']){
 const data=compute(sample,'important questions',12,2,mode)
 assert.equal(data.length,13)
 if(mode==='With RAG')assert.match(data[12],/binary search/)
 if(mode==='Missing'||mode==='Without RAG')assert.equal(data[12],'')
 if(mode==='Outdated')assert.match(data[11],/Older source/)
 if(mode==='Irrelevant')assert.match(data[11],/unrelated/)
}
assert(compute(sample,'room',6,2,'With RAG')[11].includes('twelve'))
console.log('PASS: teaching records and local retrieval scenarios')
