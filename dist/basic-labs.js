import increments from './byte-data.js'
export const byte=n=>[n.toString(2).padStart(8,'0'),n.toString(16).padStart(2,'0').toUpperCase()]
export const locations=n=>2n**BigInt(n)
export function practice(id,box){
 function put(tag,text,parent=box){
 const e=document.createElement(tag);e.textContent=text;parent.append(e);return e
 }
 function button(label,fn,parent){
 const b=put('button',label,parent);b.className='outline';b.type='button';b.onclick=fn;return b
 }
 function controls(){const row=put('div','');row.className='practice-row';return row}
 function output(){const o=put('output','');o.setAttribute('aria-live','polite');return o}
 function choice(options,fn){const row=controls();for(const k of options)button(k,()=>fn(k),row)}
 if(['bits','bytes','hexadecimal','binary'].includes(id)){
 put('h3','Build a byte')
 put('p','Each switch adds the value above it. Can you make 65 with just two switches?')
 const row=controls();row.classList.add('byte-grid')
 let n=id==='hexadecimal'?240:0
 const switches=Array.from({length:8},(_,i)=>{
 const weight=128>>i,cell=put('div','',row)
 put('small',weight,cell)
 const b=button('0',()=>{n^=weight;draw()},cell)
 b.setAttribute('aria-label','Bit worth '+weight);return b
 })
 const o=output()
 function draw(carry=false){
 switches.forEach((b,i)=>{const on=!!(n&(128>>i));b.textContent=+on;b.setAttribute('aria-pressed',on)})
 const [bits,hex]=byte(n)
 o.textContent=bits.slice(0,4)+' '+bits.slice(4)+'  ·  Decimal '+n+'  ·  Hex '+hex+'\n'+(carry?'256 needs a ninth bit. This counter keeps only the lower eight, so it returns to zero.':n===65?'64 + 1 = 65. In the ASCII text code, that byte represents A.':n===255?'All eight bits are on. Predict what +1 will do.':n===0?'Every switch is off.':switches.flatMap((_,i)=>n&(128>>i)?[128>>i]:[]).join(' + ')+' = '+n)
 }
 choice(['Clear','All on','+1'],k=>{const [,next,overflow]=increments[n];const carry=k==='+1'&&overflow;n=k==='Clear'?0:k==='All on'?255:next;draw(carry)})
 draw()
 }else if(['32-bit','64-bit'].includes(id)){
 put('h3','Count memory addresses')
 put('p','Assume one byte per address. Pick a width and see whether a 6 GiB image fits. This counts possible labels, independent of installed RAM.')
 const show=k=>{const n=locations(k);o.textContent=k+' bits → '+n.toLocaleString('en-US')+' bytes'+(k>=30?' ('+(n>>30n).toLocaleString('en-US')+' GiB)':'')+'\n'+(n>=6n*locations(30)?'Enough labels for the image. Actual mapping limits still apply.':'Too few labels to map the entire image at once.')}
 choice([2,8,32,33,64],show);const o=output();show(parseInt(id))
 }else if(['files','folders'].includes(id)){
 put('h3','Find the saved note')
 put('p','Two folders each hold notes.txt. Edit one, then switch folders to see what was saved. Unsaved edits are discarded on switching. This exercise stays in memory.')
 const files={Maths:'7 + 5 = 12',Physics:'Light travels faster than sound.'}
 let folder
 function load(k){folder=k;path.textContent='Study/'+folder+'/notes.txt';input.value=files[k];show()}
 function show(){o.textContent='Saved text · '+files[folder]+'\nDraft size · '+new TextEncoder().encode(input.value).length+' bytes in UTF-8'}
 choice(Object.keys(files),load)
 const path=put('p',''),input=put('textarea','');input.setAttribute('aria-label','Note draft');input.oninput=show
 choice(['Save','Reopen'],k=>{if(k==='Save')files[folder]=input.value;load(folder)})
 const o=output();load('Maths')
 }else{
 put('h3','Step through a calculator')
 put('p','Start with 7 and 5. The answer replaces the first number. Predict what a second addition will do.')
 let a=7
 choice(['Add','Subtract','Multiply','Reset'],k=>{
 if(k==='Reset'){a=7;o.textContent='Ready · 7 and 5';return}
 const next=k==='Add'?a+5:k==='Subtract'?a-5:a*5
 if(!Number.isSafeInteger(next)){o.textContent='Beyond this calculator’s exact range. Press Reset.';return}
 o.textContent='Input · '+a+' and 5\nInstruction · '+k+'\nOutput · '+next+'\nNext input · '+next+' and 5';a=next
 })
 const o=output();o.textContent='Ready · 7 and 5'
 }
}
