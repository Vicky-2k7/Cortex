import assert from 'node:assert/strict'
import {lab} from '../dist/lab.js'
import {Scene} from '../dist/engine.js'
const scene={}
lab(scene,()=>assert.fail('No lesson on roadmap'))
for(let i=0;i<120;i++)scene.step(.016)
assert.equal(scene.phase,undefined)
globalThis.innerWidth=1000
globalThis.window={devicePixelRatio:1}
let clears=0,width=0,height=0
const canvas={getBoundingClientRect:()=>({width,height}),set width(v){clears++;this.w=v},get width(){return this.w},set height(v){this.h=v},get height(){return this.h}}
const resize=()=>Scene.prototype.resize.call({canvas})
resize()
width=700;height=400
resize();resize()
width=0;resize()
assert.equal(clears,1)
assert.equal(canvas.width,700)
console.log('PASS: idle roadmap and hidden/visible model sizing')
