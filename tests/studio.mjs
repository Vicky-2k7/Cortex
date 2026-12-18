import assert from 'node:assert/strict'
import {train,loss,predict} from '../dist/experiment.js'
import compiled from '../dist/compiled.js'
import {choices,matrix} from '../dist/choices.js'
import {lessons,byId} from '../dist/data.js'
import {stages,authored} from '../dist/traces.js'
import {course} from '../dist/course.js'
assert.equal(matrix.length,20)
assert.equal(choices.length,20)
for(const row of [...matrix,...choices])assert.equal(row.length,4)
for(const row of choices)for(const id of row[1].split(' '))assert.ok(byId[id],id)
for(const l of lessons){
 assert.equal(compiled.graph[l.id].length,Math.min(4,lessons.filter(p=>p.domain===l.domain&&p.id!==l.id).length))
 for(const id of compiled.graph[l.id])assert.ok(byId[id]&&l.id!==id)
 const rows=stages(l,course(l),0)
 for(const row of rows)assert.ok(row.length>=5&&row.every(x=>typeof x==='string'&&x.length),l.id)
 if(authored(l.id))console.log(l.name,rows.length)
}
for(const example of compiled.examples){
 assert.match(example.tree,/Call/)
 assert.match(example.bytecode,/CALL/)
 assert.match(example.tokens,/NAME/)
}
let w=1,b=0
for(let i=0;i<10;i++) [w,b]=train(w,b,.1)
assert.ok(loss(w,b)<.1)
assert.equal(predict(6,2,0),12)
assert.deepEqual(train(-1,0,.1),[-1,0])
console.log('Notebook loss after ten passes',loss(w,b))
