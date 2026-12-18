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
import {guides,causes} from '../dist/before.js'
import {timeline} from '../dist/laboratory.js'
for(const [key,[,,inputs]] of Object.entries(labs)){
 assert.ok(guides[key].join(' ').length>100,key)
 assert.equal(causes[key].length,inputs.length,key)
}
assert.deepEqual([0,1,2,3].map(m=>[timeline(m,0)[0],timeline(m,1)[0]]),[[8,14],[8,10],[4,7],[8,11]])
assert.equal(labs.gpu[3](8,16,100)[0][3],'600.00 ms')
assert.equal(labs.learn[3](2,6,50,2,4)[0][1],'5.00')
assert.equal(labs.neuron[3](1,0,1,1,2)[0][3],'Off')
assert.equal(labs.index[3](100,10,10)[0][3],'2 reads')
for(let n=1;n<=63;n++)for(let k=1;k<=64;k++){
 const [stats,,message]=labs.search[3](n,k)
 assert.equal(message.includes('absent'),k>n)
 assert(+stats[3]<=Math.floor(Math.log2(n))+1)
}
