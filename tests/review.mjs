import {lessons,catalogue,domains,playground} from '../dist/data.js'
import {notes} from '../dist/guide.js'
import {paths} from '../dist/paths.js'
import {cases} from '../dist/cases.js'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const easy={
keyboard:'Pressing a key gives the learner a physical starting point. Show one row and column crossing before naming the matrix.',
battery:'Unplugging the laptop makes the purpose obvious. Leave voltage and protection circuitry for later.',
cooling:'Warm chips, metal fins and moving air form a visible chain. Explain throttling as slowing down to reduce heat.',
'cpu-cores':'The worker analogy explains why independent jobs can overlap. Keep the one-job counterexample.',
cache:'A favourite book close by explains a saved trip. Give L1, L2 and L3 everyday names before using the labels.',
'logic-gates':'The two buttons show exactly why both inputs must be on. Ask for a prediction before a tap.',
binary:'The four switches and visible total let a child test the place values. Explain the small base labels.',
'programming-languages':'The recipe analogy separates writing instructions from carrying them out. Show one actual instruction in plain language.',
internet:'A postal route makes the destination and return journey concrete. Label the envelope as a packet.',
dns:'Looking up a name in an address book explains the purpose. Show one example name beside its address.',
api:'The menu and weather request give a recognizable exchange. Put the actual city and temperature on the arrows.',
frontend:'Visible controls and a changing screen are immediately recognizable. Pair each tap with its visible result.',
backend:'Two people buying the last ticket clearly show why a shared decision is needed. Use that same ticket in the animation.',
database:'The book-number example gives a concrete question and matching record. Show the row beside the query.',
git:'The story ending illustrates saving, branching and merging. Let the reader compare the actual sentences.',
authentication:'The school report card makes the difference between identity and permission clear.',
javascript:'A tap and a change on screen are easy to connect. Demonstrate one button without a server first.',
python:'Renaming photos makes automation tangible. Show the filenames before and after the job.',
'ai-agents':'The calendar example explains permission, looking something up and reporting the result.',
'cloud-computing':'Borrowing a workshop explains renting remote resources. Show where the file stays when the local device turns off.',
'operating-systems':'A coordinator sharing equipment gives a good starting point. Keep the kernel definition beside the first request.',
iot:'A dry plant, a sensor and a reminder form a memorable chain. The old reading is a useful failure example.',
firewall:'Changing the allowed destination makes the decision visible. Explain a port as a numbered service entrance.',
scheduling:'Taking turns on a swing explains sharing time. Show the two programs resuming from where they stopped.',
ai:'Sorting dog and cat photos makes examples and predictions familiar. Keep classifier scores separate from accuracy.',
networks:'Printing a worksheet explains local delivery even with the internet disconnected.'
}
const hard={
laptop:'A child knows the object, but the first step assumes standby power and an embedded controller. Show what remains awake before the button press.',
cpu:'Fetch and decode arrive before a concrete instruction. Move the hidden 2 + 3 example onto the model.',
motherboard:'The storage controller and board connections appear before the learner knows what travels over each path. Follow one photo.',
gpu:'Lanes, pixels and a matrix product appear together. Colour four squares one at a time and then together before showing numbers.',
ram:'The desk analogy works. A bank, row and sense amplifier appear without a visible address. Start with a single numbered drawer.',
ssd:'A logical block, flash page and threshold voltage are three new ideas in quick succession. Follow a saved picture across a restart.',
alu:'Operand, register and carry arrive before an example. Animate 1 + 1 and show where the extra digit goes.',
registers:'The second register appears to do the addition. Explicitly show that registers hold values while the arithmetic circuit adds.',
transistor:'Gate voltage, channel and charge carriers need a labelled cross-section and an on/off control.',
compiler:'Parsing and intermediate representations need one sentence translated through every step.',
'neural-network':'The many-node model and single-neuron calculation use different scales. Start with one input and show exactly what the weight changes.',
embeddings:'The map analogy stops before the numbers appear. Give three familiar words two coordinates each and compare their distances.',
'vector-database':'A learner must already know vectors, similarity and ranking. Show one query point and circle its two closest neighbours.',
rag:'The open-book story is strong. The model immediately shows 13 labels and the scoring step introduces cosine similarity. Start with two passages and highlight the matching words.',
deployment:'The sequence starts with a commit before explaining why a file on one computer is invisible elsewhere. Show a second device trying to open it.',
docker:'Image, runtime, container and kernel are easily confused. Separate the recipe, the running copy and the host in one classroom example.',
encryption:'The lock is clear. The four-bit XOR example needs a one-bit rule and a second pass that restores the original.',
typescript:'Checking a type assumes the learner knows what a value is. Compare 12 with the text “twelve” in a shopping basket.',
java:'Compiler, bytecode and virtual machine are introduced together. Show the same library rule reaching two different machines.',
llm:'Tokens, model layers and prediction scores need a concrete next-word choice before the flow diagram.',
blockchain:'The notebook analogy needs a visible change to an old page and a separate explanation of how participants agree.',
semiconductor:'Lattice, holes, doping and electric fields need a sequence showing one missing electron before discussing conductivity.',
router:'The most specific matching network prefix requires address knowledge. Show two routes and one destination first.',
switch:'Frame, port and unknown unicast are introduced before a learner sees a local delivery. Use three named desks.',
tcp:'SYN and ACK are unexplained on the timeline. Show “Can we talk?”, “Yes, can you hear me?” and “Yes” first.',
website:'A familiar page jumps to DNS, TLS and QUIC. Follow one picture from address to screen before comparing protocols.',
'virtual-memory':'A page fault sounds like a crash. Show how a valid missing page gets a physical slot and the program continues.',
'memory-management':'Allocator, virtual region and mapping arrive together. First allocate, use and release three numbered boxes.',
'file-systems':'Folders are familiar. Metadata, blocks and cached reads need one named file mapped to its actual storage pieces.',
'system-calls':'User space and privileged code need a visible boundary. Trace one permission check across it.',
interpreter:'Dispatch and bytecode need a worked instruction. Move a pointer along three commands and update a running total.',
transformer:'The first pass assumes vectors, masks and residual paths. Highlight the word that gives a pronoun meaning before showing attention scores.',
training:'The loss formula and gradients arrive before a learner sees the difference between a guess and the correct answer.',
inference:'The output includes gradients even though no learning occurs. Freeze settings and change only the example input.',
backpropagation:'Derivatives and the chain rule need a slope demonstration and a separate update step.',
attention:'Query, keys, values and softmax appear together. Compare two clues with equal and unequal influence before showing the formula.',
quantum:'Moving from a pointer to a sine-squared formula requires angles and probability. Start with repeated zero, half and certain outcomes.',
video:'The streaming analogy works but compressed segments and decoding require a visual buffer that fills and drains.',
assistant:'Tokens, remote processing and generation need one short question broken into pieces and reassembled on screen.',
game:'The steering example needs a visible frame before and after a physics calculation. Explain texture and pixel before shading.'
}
let html='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cortex beginner review</title><style>body{max-width:800px;margin:auto;background:#071522;color:#e3f6ff;font:17px/1.55 system-ui;padding:22px}a,h2,summary{color:#78e7d7}article{border-top:1px solid #35536a;padding:14px 0}p{margin:5px 0 12px}summary{cursor:pointer}li{margin-bottom:8px}small{color:#aacbdc}</style><a href="./">Cortex</a><h1>Archived first visit review</h1><p>Can a first-time learner describe the purpose and follow the main steps without looking up a second lesson? These are editorial judgments. Advanced material can be difficult in either group.</p><a href="#needs">Needs more explanation</a> · <a href="#design">Interface</a> · <a href="#planned">Unpublished topics</a>'
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;')
const glossary=readFileSync('dist/tutor.js','utf8').split('const words={')[1].split('\n}')[0]
const definitions=[...glossary.matchAll(/'([^']+)':/g)].map(x=>x[1].toLowerCase())
for(let [label,list] of [['Easier to follow',easy],['Needs more explanation',hard]]){
html+='<h2 id="'+(list===hard?'needs':'easy')+'">'+label+' · '+Object.keys(list).length+'</h2>'
for(const l of lessons.filter(l=>list[l.id])){
const lines=[...notes[l.id],l.definition,...l.depth,l.example,l.failure,...(cases[l.id]||[]),...(paths[l.id]||l.steps).flatMap(s=>[s.name,s.note,s.detail]),l.quiz.q,...l.quiz.answers,l.quiz.feedback].filter(Boolean)
html+='<article><a href="./#lesson/'+l.id+'">'+esc(l.name)+'</a><p>'+list[l.id]+'</p><details><summary>Inspect the wording</summary><small>Automatic flags identify long passages or possible abbreviations without a dedicated glossary entry. Some are explained in the sentence itself.</small><ol>'+lines.map(t=>{let flags=[...new Set((t.match(/\b[A-Z]{2,}\b/g)||[]).filter(a=>!definitions.includes(a.toLowerCase())))];if(t.split(/\s+/).length>32)flags.push('long passage');return '<li>'+esc(t)+(flags.length?' <small>Check · '+flags.join(', ')+'</small>':'')+'</li>'}).join('')+'</ol></details></article>'
}}
if(lessons.some(l=>!(easy[l.id]||hard[l.id])))throw Error('missing')
html+='<h2 id="design">Interface review</h2><p><b>Easy.</b> The welcome has a clear entry and skip button. Search accepts ordinary names. Previous and Next help replay a missed step. The progress screen counts published lessons separately.</p><p><b>Hard.</b> The desktop rail hides category names behind symbols. The Universe map gives no recommended starting point. The catalogue mixes unavailable entries with lessons. Colour alone cannot explain which direction information travels. Lab controls can push the explanation below the phone screen. The command box does not list supported actions. Some quizzes reward guessing because the wrong choices are unrelated. The 36 Playground items describe future experiments.</p><h2 id="planned">Unpublished entries · '+catalogue.filter(x=>!x.id).length+'</h2><p>These have no lesson to judge.</p>'+domains.map(d=>'<details><summary>'+esc(d.name)+'</summary>'+catalogue.filter(x=>!x.id&&x.domain===d.id).map(t=>esc(t.topic)).join(' · ')+'</details>').join('')
writeFileSync('dist/review.html',html)
console.log(Object.keys(easy).length,Object.keys(hard).length)
