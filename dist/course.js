import {termsFor} from './tutor.js'
import {roots,chain} from './roots.js'
import {stories,scenes} from './stories.js'
import {paths} from './paths.js'
import {notes} from './guide.js'
import {foundation} from './learn.js'
export const levels=['Start here','Building blocks','Core idea','Inside','Real use','Advanced']
const deeper={
'How machines learn':'Keep a separate set of unfamiliar examples. If practice improves while fresh results worsen, the learner may have memorized quirks. This is overfitting. For forecasts, test on later dates to avoid borrowing clues from the future.',
'Predict numbers and categories':'A number prediction can be checked by averaging the size of each miss. For a category, count false alarms and missed cases separately. A filter that hides an important letter can cost more than one that lets junk through.',
'Discover patterns':'Try changing metres to centimetres for just one measurement. Differences along that direction become 100 times larger. Methods based on distance can now give it much more influence. Choose units or rescale the clues before interpreting the result.',
'Boosted trees':'If a home costs 100 and the first guess is 80, the gap is 20. A correction of one tenth of that gap moves the estimate to 82. Smaller steps often need more trees. Test on unseen sales to decide when to stop.',
'Deep learning architectures':'A layer that only multiplies and adds can be merged with another such layer. A bend, such as replacing negative totals with zero, lets a stack model more complicated relationships. Extra layers use memory and may make practice harder.',
'Model families':'Compare the named release with another on the same examples. Check which input types it accepts, what kind of output it gives and whether you can obtain its learned numbers. A family name alone guarantees none of these.',
'Data stores':'Suppose two buyers see the last item. Both can read “one” before either updates it. A safe design must make the stock check and reservation behave like one protected operation. A faster lookup alone cannot fix this.',
'Inside a computer':'Measure time for the same job. If a ten-second task spends eight seconds waiting, even making the other two seconds twice as fast only saves one second. Find what limits the complete task before choosing faster parts.'
}
const extras={
 llm:'Try two ways of choosing a token. Always choosing the highest score gives the same next piece for fixed scores. Sampling means drawing from the possible pieces by chance. A setting called temperature can spread or concentrate those chances. Even the most likely choice can be wrong. Instruction tuning adds practice on requests and responses. Retrieval supplies evidence at the moment of answering instead.',
 rag:'Take counts for rain and bus. The question [1, 0] points in the same direction as [2, 0], while [0, 2] points across it. Cosine similarity compares directions, giving 1 and 0 here. A page about showers could score zero. Try one result, then several. More passages may recover an answer or bury it. The local demonstration quotes passages. It does not run a language model.',
 cuda:'If each block contains 128 threads, eight blocks give 1,024 threads. For 1,000 dots the extra 24 must avoid writing beyond the picture. The chip may run the blocks in different orders, so one block should not assume another has finished.',
 kubernetes:'A readiness check asks whether a copy should receive visitors. A liveness check asks whether a stuck container should restart. A slow but healthy app can suffer repeated restarts if the check allows too little startup time.'
}
export function course(l){
 const [name,intro,why,contrast]=notes[l.id],r=l.record
 const [question,map,test,answer]=stories[l.id]||scenes[l.id]||[r.question,r.map,r.challenge,r.limit]
 const keys=chain(l),steps=paths[l.id]||l.steps
 return [
 [[question,map],['Before we begin',roots.computer.text],['What counts as information?',roots.data.text]],
 keys.filter(k=>!['computer','data'].includes(k)).map(k=>[roots[k].title,roots[k].text]),
 [[name,intro],[r?'What goes in?':'Why use it?',r?r.input:why],['Connect the clues',foundation(l)]],
 steps.map(s=>[s.name,s.note]),
 [['Try it in context',r?r.input+' '+(r.team?r.io:r.method)+' '+r.result:l.example],[answer?test:'Where could this example go wrong?',answer||test],r?.challenge?['Predict the steps',r.map]:['Watch for this',l.failure]],
 [['Under the surface',r?.advanced||extras[l.id]||deeper[r?.group]||l.depth[2]],['Choice and trade-off',contrast],['Explain it back',question+' Walk through the three changes, name one limit and say what you would check.']]
 ]
}
const $=id=>document.getElementById(id)
function add(host,tag,text,click){
 const e=document.createElement(tag);e.textContent=text;host.append(e)
 if(click){e.type='button';e.onclick=click}
 return e
}
export function paint(l,n){
 const host=$('unit'),all=course(l),rows=all[n]
 if(host.dataset.lesson!==l.id)host.positions={}
 const pos=Number(host.dataset.lesson===l.id&&host.dataset.level===String(n)?host.dataset.pos:host.positions?.[n])||0
 Object.assign(host.dataset,{lesson:l.id,level:n,pos})
 const nav=[...document.querySelectorAll('[data-depth]')]
 document.querySelectorAll('[data-track]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.track===(n<2?0:n<5?3:5))))
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 function draw(i,focus){
 host.dataset.pos=i;host.positions[n]=i;host.replaceChildren()
 const [title,body]=rows[i]
 add(host,'small',levels[n]+'   /   '+(i+1)+' of '+rows.length)
 const h=add(host,'h2',title);h.tabIndex=-1
 if(n===0&&i===0){
 const list=add(host,'ol','')
 body.split('→').forEach(x=>add(list,'li',x.trim()))
 }else if(n===4&&i===1){
 const check=add(host,'details','');add(check,'summary','Make your prediction, then reveal the answer');add(check,'p',body)
 }else add(host,'p',body)
 if(n===3){
 add(host,'small',l.steps?'The shapes mark stages in a process. The highlight shows which stage you are following.':'The shapes stand for parts. The highlight points to the part doing this job. Signals illustrate a path, not actual speed or size.')
 }
 if(n===5&&i===2){const a=add(host,'details','');add(a,'summary','Compare your explanation');add(a,'p',all[0][0][1]+' · '+l.failure)}
 const bar=add(host,'div','');bar.className='walk'
 if(n||i)add(bar,'button','‹ Back',()=>i?draw(i-1,true):jump(n-1,true))
 if(i+1<rows.length||n<5)add(bar,'button',i+1<rows.length?'Next ›':levels[n+1]+' ›',()=>i+1<rows.length?draw(i+1,true):jump(n+1,false)).className='primaryStep'
 add(bar,'button',n===3?'Follow this step':n===5?'Practise with cards':'Open walkthrough',()=>{
 if(n===3)document.dispatchEvent(new CustomEvent('courseStep',{detail:i}))
 if(n!==3&&n!==5)$('studio').openWalk()
 const el=$(n===5?'study':n===3?'sequence':'studio');el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'})
 })
 if(n>0){
 const matches=termsFor(title+' '+body)
 if(matches.length){
 const glossary=add(host,'details','');add(glossary,'summary','Words in this step · '+matches.length)
 for(const [word,text] of matches){const d=add(glossary,'details','');add(d,'summary',word);add(d,'p',text)}
 }
 const index=add(host,'details','');add(index,'summary','Review the basics here')
 for(const k of chain(l)){const d=add(index,'details','');add(d,'summary',roots[k].title);add(d,'p',roots[k].text)}
 }
 if(focus){h.focus({preventScroll:true});$('course').scrollIntoView({block:'start'})}
 }
 function jump(to,end){nav[to].click();host.dataset.pos=end?all[to].length-1:0;paint(l,to);$('unit').querySelector('h2').focus({preventScroll:true});$('course').scrollIntoView({block:'start'})}
 draw(pos,false)
}
