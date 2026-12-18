import assert from 'node:assert/strict'
import {labs,bindings} from '../dist/laboratory.js'
import {byId} from '../dist/data.js'
import {trials} from '../dist/playground.js'
assert.equal(trials.length,38)
for(const [,id] of trials)assert(byId[id])
for(const [id,items] of Object.entries(bindings)){assert(byId[id]);for(const item of items)assert(labs[item])}
assert.deepEqual(labs.ram[3](2,1,40)[0],['Theoretical bandwidth','89.6 GB/s','CAS latency','14.29 ns'])
assert.equal(labs.ram[3](2,0,40)[0][1],'44.8 GB/s')
assert.equal(labs.locks[3](0,1)[0][3],'Deadlock')
assert.equal(labs.allocate[3](12,1)[0][3],'8 MiB')
assert.equal(labs.disk[3](50,0)[0][1],'233 tracks')
for(const [name,[,,inputs,compute]] of Object.entries(labs)){
 let cases=[[]]
 for(const [,min,max,start] of inputs) cases=cases.flatMap(xs=>(Array.isArray(min)?min.map((_,i)=>i):[min,start,max]).map(x=>[...xs,x]))
 for(const args of cases)assert(!/NaN|Infinity|undefined/.test(JSON.stringify(compute(...args))),name+args)
}
console.log(Object.keys(labs).length,'labs passed defaults and bounds')
