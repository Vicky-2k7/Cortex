import assert from 'node:assert/strict'
import {reader,silence} from '../dist/reader.js'
const make=(p,t,text='',click)=>{
 const e={tag:t,textContent:text,children:[],onclick:click,replaceChildren(){this.children=[]},prepend(a){this.children.unshift(a)},get firstChild(){return this.children[0]},setAttribute(k,v){this[k]=v}}
 p?.children.push(e);return e
}
const root=make(null,'div')
const tree=node=>[node,...node.children.flatMap(tree)]
function btn(label){const b=tree(root).find(x=>x.textContent===label);assert.ok(b&&!b.disabled,label);b.onclick()}
let current,spoken=0
globalThis.document={createElement:t=>make(null,t)}
globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
globalThis.window={SpeechSynthesisUtterance,speechSynthesis:{
 getVoices:()=>[],addEventListener(){},removeEventListener(){},
 speak(u){current=u;spoken++},pause(){this.paused=true},resume(){this.paused=false},cancel(){current=null}
}}
reader(root,[['Test',['one','two','three']]],make)
assert.equal(spoken,0)
btn('Play');assert.equal(current.text,'one')
btn('Pause');assert.ok(window.speechSynthesis.paused)
btn('Resume');assert.ok(!window.speechSynthesis.paused)
current.onend();assert.equal(current.text,'two')
btn('Next passage');assert.equal(current.text,'three')
btn('Previous');assert.equal(current.text,'two')
btn('Restart');assert.equal(current.text,'one')
const stale=current;btn('Stop');stale.onend();assert.equal(current,null)
btn('3 · three');btn('Play');assert.equal(current.text,'three')
silence();assert.equal(current,null)
delete window.speechSynthesis
const fallback=make(null,'div')
reader(fallback,[['Test',['one']]],make)
assert.ok(tree(fallback).some(e=>e.textContent.includes('unavailable')))
console.log('Speech controller and fallback passed with a test double')
