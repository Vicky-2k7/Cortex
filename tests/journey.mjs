import assert from 'node:assert/strict'
import {units,needs,order,lookup,nextLesson} from '../dist/road.js'
import {lessons,byId} from '../dist/data.js'
import {scenario,lessonsByExample} from '../dist/scenarios.js'
import {weather,stream,fit,score,pets} from '../dist/demos.js'
import {stages} from '../dist/traces.js'
import {course} from '../dist/course.js'
import {readFileSync} from 'node:fs'
assert.equal(units.length,14)
assert.equal(order.length,lessons.length)
assert.equal(new Set(order).size,order.length)
for(const [i,id] of order.entries()){
 assert.ok(byId[id])
 assert.ok(lookup(byId[id].name).includes(id),id)
 assert.ok(needs(id).every(k=>byId[k]&&order.indexOf(k)<i))
 const spec=scenario(id)
 const rows=spec?.steps.length?spec.steps:stages(byId[id],course(byId[id]),0).map(([t,,n])=>[t,n])
 assert.ok(rows.length&&rows.every(([title,script])=>title&&script?.length>5),id)
 assert.equal(new Set(rows.map(x=>x[1])).size,rows.length,id)
}
assert.equal(nextLesson([order[0]],order[0]),order[1])
assert.equal(nextLesson(order,order.at(-1)),undefined)
for(const q of ['WSL','Windows Subsystem for Linux'])assert.equal(lookup(q)[0],'wsl')
for(const k of Object.keys(lessonsByExample)){
 const s=scenario(k)
 assert.ok(s.q&&s.intro&&s.more&&s.end&&byId[k],k)
}
for(const [city,condition,code] of [['Hyderabad','Normal',200],['invalid','Normal',404],['','Normal',400],['Mumbai','Offline',0],['Delhi','Unavailable',503],['Delhi','Rate limit',429]])assert.equal(weather(city,condition)[0],code)
let s={buffer:2,play:true,time:0}
for(let i=0;i<4;i++)s=stream(s,0,6)
assert.equal(s.play,false)
assert.equal(stream(s,12,0).play,true)
let w=[0,0,0]
for(let i=0;i<10;i++)w=fit(w).weights
assert.ok(fit(w).loss<Math.log(2))
assert.ok(score(pets[4],w)<.5&&score(pets[5],w)>.5)
assert.doesNotMatch(readFileSync('dist/index.html','utf8'),/data-depth|data-track|id="tracks"/)
console.log(order.length,'lessons, 14 stages, aliases, order, samples, failures and simulations passed')
