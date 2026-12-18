import assert from 'node:assert/strict'
import {byte,locations} from '../dist/basic-labs.js'
import {byId} from '../dist/data.js'
import {basics} from '../dist/basics.js'
for(const row of basics)assert.equal(byId[row.id].record,row)
for(let n=0;n<256;n++){
 const [bits,hex]=byte(n)
 assert.equal(bits.length,8)
 assert.equal(hex.length,2)
 assert.equal(parseInt(bits,2),n)
 assert.equal(parseInt(hex,16),n)
}
assert.equal(locations(32),4294967296n)
assert.equal(locations(64),18446744073709551616n)
