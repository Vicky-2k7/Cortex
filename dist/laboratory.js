import {guides,causes} from './before.js'
// All quantities are explicit teaching assumptions. No device telemetry.
export function memory(rate,channels,cl){return {bandwidth:rate*8*channels/1000,ns:cl*2000/rate}}
export function cpu(count,cpi,ghz,cores,parallel){
 const seconds=count*cpi/ghz
 return [seconds,seconds*(1-parallel/100+parallel/100/cores)]
}
export function pages(refs,size,lru){
 const frames=[],events=[]
 for(const key of refs){
 const index=frames.indexOf(key),hit=index>=0
 let removed
 if(hit&&lru)frames.splice(index,1)
 if(!hit&&frames.length===size)removed=frames.shift()
 if(!hit||lru)frames.push(key)
 events.push({key,hit,removed,frames:frames.slice()})
 }
 return events
}
export function schedule(a,b,slice,cost){
 const jobs=[a,b],runs=[]
 for(let t=0;jobs.some(x=>x>0);t++){
 const i=t%2,n=Math.min(jobs[i],slice)
 if(!n)continue
 if(runs.length&&runs.at(-1)[0]!==i)runs.push([2,cost])
 runs.push([i,n]);jobs[i]-=n
 }
 return runs
}
const f=n=>n.toFixed(2)
const integer=(label,min,max,start,step=1)=>[label,min,max,start,step]
const select=(label,values,start)=>[label,values,start]
export const labs={
 ram:['RAM performance laboratory','Will a second memory channel make the first byte arrive sooner?',[
 select('Memory configuration',['DDR4-3200','DDR5-4800','DDR5-5600','DDR5-6000','DDR5-6400'],2),
 select('Memory channels · 64 data bits each',['Single channel','Dual channel'],1),
 integer('CAS latency · clock cycles',12,64,40)],
 (i,c,cl)=>{
 const rate=[3200,4800,5600,6000,6400][i],{bandwidth,ns}=memory(rate,c+1,cl)
 return [['Theoretical bandwidth',bandwidth.toFixed(1)+' GB/s','CAS latency',f(ns)+' ns'],
 rate+' × 8 × '+(c+1)+' = '+(rate*8*(c+1)).toLocaleString('en-US')+' MB/s\nCL'+cl+' × 2,000 ÷ '+rate+' = '+f(ns)+' ns',
 'A 64-bit data path moves 8 bytes per transfer. Multiply millions of transfers per second by bytes and channels. Divide MB/s by 1,000 for decimal GB/s. With the same rate, one channel supplies '+(rate*.008).toFixed(1)+' GB/s and two supply '+(rate*.016).toFixed(1)+' GB/s.',
 'Double data rate memory transfers twice per clock cycle. At '+rate+' MT/s the clock here is '+rate/2+' MHz. One cycle takes '+f(2000/rate)+' nanoseconds. CL counts cycles from a read command to first data when the row is open. An extra channel increases potential throughput without changing this delay.',
 'Streaming large arrays, integrated graphics and CPU model inference can benefit from bandwidth. Dependent lookups may spend more time waiting. Refresh, contention, controller delays and row changes are excluded. Some settings are illustrative only.']
 }],
 capacity:['Memory budget','When does a large application force other data out of memory?',[
 select('Installed RAM · GiB',['4','8','16','32','64'],2),integer('System and background · GiB',1,12,4),integer('Active apps',1,12,4),integer('Working set per app · GiB',1,16,3)],
 (i,base,n,each)=>{const total=[4,8,16,32,64][i],need=base+n*each
 return [['Requested',need+' GiB','Demand / capacity',f(100*need/total)+'%'],base+' + '+n+' × '+each+' = '+need+' GiB',
 need>total?'The active sets exceed RAM by '+(need-total)+' GiB. The OS can reclaim cached files, compress memory or move cold pages to storage. Repeatedly needing those pages can cause long stalls. Allocation can fail.':'There is '+(total-need)+' GiB of headroom in this model. More capacity alone will not make the processor execute instructions faster.',
 'A working set is the data a program actively uses. This assumes private, non-overlapping sets and excludes device reservations. Demand above 100% is not physical occupancy.',[need/total]]}],
 cpu:['CPU execution time','Can a slower clock finish a task first?',[
 integer('Instructions · billions',1,100,12),integer('Cycles per instruction',.5,5,1.5,.1),integer('Clock · GHz',1,6,3,.1),integer('Cores',1,16,4),integer('Parallel share · %',0,100,80,5)],
 (n,c,g,k,p)=>{const [one,many]=cpu(n,c,g,k,p)
 return [['One core',f(one)+' s','Ideal shared time',f(many)+' s'],n+' × '+c+' ÷ '+g+' = '+f(one)+' s\n'+f(one)+' × ('+f(1-p/100)+' + '+f(p/100)+' ÷ '+k+') = '+f(many)+' s',
 'Multiply instructions by average cycles per instruction (CPI) to get cycles. GHz means billions of cycles per second. The serial portion runs once. Only the parallel portion divides among cores.',
 'A 4 GHz core at 2 CPI averages 2 billion instructions per second. A 3 GHz core at 1 CPI averages 3 billion. Compare identical tasks and instruction counts. The ideal split ignores synchronization, heat and contention.',[1,many/one]]}],
 cache:['Cache access time','How expensive are rare misses?',[integer('Hits in 100 reads',0,100,95),integer('Lookup · ns',1,20,2),integer('Extra miss penalty · ns',10,250,80)],
 (hits,h,p)=>[['Average read',f(h+(100-hits)*p/100)+' ns','Misses',100-hits+' / 100'],h+' + '+(100-hits)+' ÷ 100 × '+p+' ns',
 'Every request pays for a lookup. Only misses pay the additional trip. With 100 reads, the extra time is '+(100-hits)*p+' ns in total.',
 'A repeated walk over nearby data can improve hits. This single-level example ignores requests that overlap in time.',[hits/100,1-hits/100]]],
 llm:['Model memory and response time','Can the weights fit, and how long would a reply take?',[
 integer('Parameters · billions',1,80,7),select('Bits per weight',['4','8','16','32'],0),integer('Prompt · tokens',128,8192,2048,128),integer('Reply · tokens',64,2048,512,64),integer('Context limit · tokens',1024,16384,4096,1024),integer('Generation · tokens/s',1,100,20)],
 (n,i,p,r,c,s)=>{const bits=[4,8,16,32][i];return [['Weights only',f(n*bits/8)+' GB','Decode time',f(r/s)+' s'],n+' billion × '+bits+' bits ÷ 8 = '+f(n*bits/8)+' GB\n'+p+' + '+r+' = '+(p+r)+' tokens out of '+c+'\n'+r+' ÷ '+s+' = '+f(r/s)+' s',
 p+r>c?'This request exceeds the selected context by '+(p+r-c)+' tokens. Shorten the prompt or reply. The displayed time assumes the reply could run.':'The prompt and response fit with '+(c-p-r)+' tokens to spare before any additional system messages.',
 'Eight bits make one byte. Quantization stores weights with fewer bits. Scales, temporary results, cached keys and values, and runtime memory increase the actual requirement. The assumed speed excludes prompt processing and network delay.',[(p+r)/c]]}],
 attention:['Attention mixing desk','Which clue affects the answer more?',[integer('First matching score',-5,5,2,.5),integer('Second matching score',-5,5,1,.5),integer('Temperature',.2,3,1,.1)],
 (a,b,t)=>{const x=1/(1+Math.exp((b-a)/t));return [['First clue',f(100*x)+'%','Second clue',f(100*(1-x))+'%'],'exp('+a+' ÷ '+t+') ÷ (exp('+a+' ÷ '+t+') + exp('+b+' ÷ '+t+')) = '+x.toFixed(4),
 'exp raises the number e (about 2.718) to a power. Dividing each positive result by their sum makes the two shares add to one. With values 10 and 20, the weighted result is '+f(x*10+(1-x)*20)+'.',
 'Equal scores give equal shares. A lower temperature sharpens differences. This two-score softmax illustrates a general calculation. Real attention scales dot products and may mask positions. Sampling temperature usually acts on output scores.',[x,1-x]]}],
 internet:['File transfer laboratory','Why does a fast link still feel slow?',[integer('File · MB',1,500,50),integer('Link · megabits/s',1,500,100),integer('Round trip · ms',0,500,60),integer('Payload · bytes',100,1460,1200,20),integer('Receive window · KiB',8,1024,256,8)],
 (size,link,ms,packet,buffer)=>{const count=Math.ceil(size*1e6/packet),wire=size*1e6+count*40,rate=Math.min(link,ms?buffer*1024*8/(ms*1000):Infinity)
 return [['Transfer + one round trip',f(wire*8/(rate*1e6)+ms/1000)+' s','Effective ceiling',f(rate)+' Mb/s'],count.toLocaleString('en-US')+' packets × 40 header bytes + '+size+' MB\n'+wire+' bytes × 8 ÷ '+Math.round(rate*1e6)+' bits/s + '+ms/1000+' s',
 'A megabyte has eight megabits. Round-trip time measures the delay until a reply. A window limits unacknowledged bytes. Its size divided by round-trip time caps the data rate even on a fast link.',
 'Small packets increase header overhead. Assumes one round trip, an illustrative 40-byte header, a full window and no losses. Real transfers ramp up and may share the link.']}],
 scheduling:['Sharing one CPU','What does a shorter time slice cost?',[integer('Task A · ms',1,20,8),integer('Task B · ms',1,20,5),integer('Slice · ms',1,10,3),integer('Switch cost · ms',0,2,.2,.1)],
 (a,b,q,c)=>{const runs=schedule(a,b,q,c),n=runs.filter(x=>x[0]===2).length,time=a+b+n*c;return [['Finish',f(time)+' ms','Useful work',f(100*(a+b)/time)+'%'],a+' + '+b+' + '+n+' switches × '+c+' = '+f(time)+' ms',
 runs.filter(r=>r[0]!==2).map(([i,t])=>'AB'[i]+' '+t+' ms').join(' → '),
 'Round robin lets each ready thread run for up to one slice. A switch saves one thread’s state and loads another. Short slices improve response but add overhead. Both tasks arrive together and never block.']}],
 paging:['Page replacement','Which page gets evicted?', [integer('Physical frames',1,5,3),select('Policy',['First in, first out','Least recently used'],0),integer('Requests to trace',1,10,10)],
 (size,policy,n)=>{const steps=pages([1,2,3,1,4,1,2,5,1,2].slice(0,n),size,policy),faults=steps.filter(x=>!x.hit).length;return [['Page faults',String(faults),'Hits',String(n-faults)],steps.map(s=>s.key+' → ['+s.frames.join(' ')+'] '+(s.hit?'hit':'fault')+(s.removed?' · evict '+s.removed:'')).join('\n'),
 'A page is a fixed-size piece of virtual memory. A frame holds one page in RAM. On a fault here the needed page is absent. When full, remove the oldest arrival or the least recently used page. The leftmost item is next for removal.',
 'The request sequence stays fixed. Try three frames and compare step five. Many real systems approximate recency, and a fault does not always require disk access.']}],
 package:['Dependency resolver','Can two libraries share a compatible version?', [select('Chart needs',['Colour 1.x','Colour 2.x'],0),select('Report needs',['Colour 1.x','Colour 2.x','Colour 1.x or 2.x'],1)],
 (a,b)=>[['Result',b===2||a===b?'Compatible':'Conflict','Selected',b===2||a===b?'Colour '+(a+1)+'.4':'None'],'Project → Chart → Colour '+(a+1)+'.x\nProject → Report → Colour '+(b===2?'1.x or 2.x':(b+1)+'.x'),
 b===2||a===b?'The allowed ranges overlap. One installed copy can serve both parents.':'The ranges do not overlap. Try a release of Report that accepts both versions. Forcing a version could break the other library.',
 'These invented packages share one environment with two candidate versions, 1.4 and 2.4. The exercise never installs software.']]
}
export const bindings={ram:['ram','capacity'],cpu:['cpu','cache'],cache:['cache'],llm:['llm','attention'],attention:['attention'],transformer:['attention'],'generative-ai':['llm'],'package-managers':['package'],pip:['package'],internet:['internet'],networks:['internet'],tcp:['internet'],scheduling:['scheduling'],'operating-systems':['scheduling','paging'],'virtual-memory':['paging'],'memory-management':['capacity','paging'],threads:['scheduling'],'cpu-cores':['cpu'],video:['internet']}
export function laboratory(host,id){
 const add=(parent,t,s='')=>{const e=document.createElement(t);e.textContent=s;parent.append(e);return e}
 for(const key of bindings[id]||[]){
 const [title,question,inputs,compute]=labs[key],box=add(host,'details')
 box.className='mathlab';box.open=key===bindings[id][0]
 add(box,'summary',title);add(box,'p',question)
 for(const paragraph of guides[key])add(box,'p',paragraph)
 const form=add(box,'div');form.className='parameters'
 const controls=inputs.map(([label,min,max,start,step])=>{
 const wrap=add(form,'label',label)
 const list=Array.isArray(min),v=add(wrap,list?'select':'input')
 if(list)min.forEach((x,i)=>add(v,'option',x).value=i)
 else Object.assign(v,{type:'range',min,max,step,value:start})
 const initial=list?max:start
 v.value=initial
 const out=add(wrap,'strong')
 return {v,initial,out,label,list}
 })
 const result=add(box,'output');result.setAttribute('aria-live','polite')
 const reset=add(box,'button','Reset values')
 reset.onclick=()=>{controls.forEach(({v,initial})=>v.value=initial);render()}
 let previous,prior
 function render(){
 const args=controls.map(({v,out,list,label})=>{out.textContent=list?'':(label.startsWith('CAS')?'CL':'')+v.value;return +v.value})
 const [values,formula,...notes]=compute(...args)
 result.replaceChildren()
 const changed=args.map((v,i)=>previous&&previous[i]!==v?i:-1).filter(i=>i>=0)
 if(changed.length){
 for(const i of changed){
 const options=inputs[i][1],name=v=>Array.isArray(options)?options[v]:v
 add(result,'p',inputs[i][0]+' · '+name(previous[i])+' → '+name(args[i])+'. '+causes[key][i])
 }
 add(result,'small','Previously · '+prior.join(' '))
 }
 previous=args;prior=values
 if(key==='ram'){
 for(let j=0;j<=args[1];j++){
 const lane=add(result,'div','Channel '+(j+1)+' · '+(parseInt(inputs[0][1][args[0]].split('-')[1])*.008).toFixed(1)+' GB/s')
 lane.className='channelRoad'
 }
 }
 const stats=add(result,'div');stats.className='figures'
 for(let i=0;i<values.length;i+=2){const cell=add(stats,'div');add(cell,'span',values[i]);add(cell,'strong',values[i+1])}
 add(result,'pre',formula)
 for(const note of notes)if(Array.isArray(note)){for(const [j,n] of note.entries()){const title=({gpu:['Copy share','Calculation share'],search:['Linear share of stack','Binary share of stack'],index:['Scan baseline','Guide reads relative to scan'],capacity:['Demand relative to installed memory'],cpu:['Single-core baseline','Shared time relative to baseline'],cache:['Hits','Misses'],attention:['First clue','Second clue'],llm:['Context used']})[key]?.[j]||'Relative share';add(result,'small',title+' · '+(100*n).toFixed(1)+'%');const m=add(result,'meter');m.max=1;m.value=Math.min(1,n);m.setAttribute('aria-label',title)}}else add(result,'p',note)
 add(result,'small','Illustrative model · not a measured benchmark')
 }
 for(const {v} of controls)v.oninput=render
 render()
 }
}

labs.disk=['Disk scheduling','How far must a mechanical drive move its read head?',[
 integer('Initial track',0,100,50),select('Request order',['Arrival','Nearest first'],0)],(start,near)=>{
 let pos=start,total=0
 const q=[12,92,24,71],moves=[]
 while(q.length){
 if(near)q.sort((a,b)=>Math.abs(a-pos)-Math.abs(b-pos))
 const n=q.shift(),d=Math.abs(pos-n)
 total+=d;moves.push(pos+' → '+n+'  ('+d+' tracks)');pos=n
 }
 return [['Travel',total+' tracks','Average',total/4+' tracks'],moves.join('\n'),'All four requests are ready together. Each distance is the absolute difference between two track numbers. Sum the distances and divide by four for mean movement.','A track is a circular data path. Moving between tracks costs time. Serving a nearby track first may reduce movement, but a stream of nearby arrivals can leave distant requests waiting. Rotation and transfer times are omitted. Solid-state drives have no moving head.']
}]
labs.locks=['Deadlock','Can both tasks finish if neither releases its first lock?',[
 select('Task A',['Printer then file','File then printer'],0),select('Task B',['Printer then file','File then printer'],1)],(a,b)=>{
 const x=['printer','file']
 return [['Blocked after first requests',a===b?1:0,'Final state',a===b?'Both finish':'Deadlock'],
 'A locks '+x[a]+' → B requests '+x[b]+'\n'+(a===b?'B waits → A takes '+x[1-a]+' → A releases both → B runs':'A waits for B → B waits for A'),
 'A lock lets one task use a resource at a time. Here A acts first, then B tries its first lock before A requests its second. Each releases only after acquiring both.',
 a===b?'A consistent order breaks the circle. Waiting is temporary because the holder can finish.':'Both are stuck even with spare CPU time. Make both choose the same order. A timeout can also break a wait, but the interrupted task must safely undo partial work.']
}]
labs.allocate=['Memory allocation','Can a request fail even when enough memory is free?',[
 integer('Requested MiB',1,24,12),select('Layout',['Separate gaps','Compacted'],0)],(n,c)=>{
 const gaps=c?[20]:[4,10,6],i=gaps.findIndex(g=>g>=n)
 return [['Largest gap',Math.max(...gaps)+' MiB','Remaining free',(i<0?20:20-n)+' MiB'],
 gaps.map(g=>g+' MiB').join(' + ')+' = 20 MiB\n'+(i<0?'No gap fits':'Use gap '+(i+1)+' → '+(gaps[i]-n)+' MiB left in that gap'),
 'A mebibyte (MiB) holds 1,048,576 bytes. This first-fit allocator scans gaps in address order and stops at the first contiguous space large enough. Live data separates the gaps.',
 n>20?'Even moving all live data cannot supply this request. Reduce the request.':'Scattered free space is external fragmentation. Compaction moves live data to join gaps, which takes time and may be impossible for fixed buffers. Paging can instead map scattered physical frames to consecutive virtual addresses.']
}]
bindings['operating-systems'].push('locks','allocate','disk')
bindings.processes=['scheduling','locks']
bindings['memory-management'].push('allocate')
bindings['file-systems']=['disk']

export function timeline(mode,io){
 // Two independent jobs, each with four work units, broken by an optional wait.
 const jobs=[0,0],wake=[0,0],lines=['','']
 let turn=0,t=0
 while(jobs.some(x=>x<4)){
 const ready=[turn,1-turn].filter(i=>jobs[i]<4&&wake[i]<=t&&(mode!==0||i===0||jobs[0]===4))
 const active=ready.slice(0,mode<2?1:2)
 for(const i of [0,1]){
 const share=mode===3&&active.length===2
 lines[i]+=active.includes(i)?share?'◐':'■':wake[i]>t?'○':'·'
 if(active.includes(i)){
 jobs[i]+=share?.5:1
 if(io&&jobs[i]===2)wake[i]=t+4
 }
 }
 if(active.length)turn=1-active[0]
 t++
 }
 return [t,lines]
}
labs.workers=['Two jobs on a laptop','Can a second worker finish sooner?',[
select('Execution',['One core · one thread','One core · two threads','Two cores · two threads','One core · two SMT slots'],0),
select('Workload',['Calculation only','Wait for input/output'],0)],(m,w)=>{
 const [t,lines]=timeline(m,w)
 return [['Elapsed',t+' ticks','Work','8 units'],lines.map((line,i)=>(i?'B ':'A ')+line).join('\n'),
 '■ full turn   ◐ shared half turn   ○ waiting   · no work this turn',
 ['One thread finishes A before starting B. A blocking wait freezes both jobs.','The core alternates ready jobs. While one waits, the other can run. Switching costs are ignored here.','Each job has its own core. Both can compute at once, but neither can skip its own wait.','Both logical slots share a core. When both compute we give each half the capacity. A waiting job frees capacity. This split illustrates contention, not a universal SMT ratio.'][m],
 w?'The wait begins after two work units and lasts three ticks per job. Compare the gaps in each row.':'No job waits for a device. There is no idle time to recover on one core.']
}]
bindings.threads=['workers','scheduling','locks']
bindings.hdd=['disk']
for(const id of ['packets','bandwidth','latency','routing'])bindings[id]=['internet']
labs.gpu=['Moving work to a GPU','Where does the time go?',[
 integer('Input · GB',1,32,8),integer('Connection · GB/s',1,64,16),integer('Calculation · ms',10,500,100,10)],(size,speed,ms)=>{
 const copy=size*1000/speed,total=copy+ms
 return [['Copy',f(copy)+' ms','Total',f(total)+' ms'],size+' ÷ '+speed+' × 1000 + '+ms+' = '+f(total)+' ms',
 copy>ms?'Copying takes longer. Reusing data already on the GPU may help more than faster arithmetic.':'Calculation is at least half of the time. The connection cannot speed up that work.',
 'Assumes the data fits, a steady link, no overlap and no return copy. Shared memory systems can behave differently.',[copy/total,ms/total]]
}]
labs.learn=['Learning from one example','Can a better training score make tomorrow’s prediction worse?',[
 integer('Initial guess · seats',0,20,2),integer('Training day · people',0,20,6),integer('Correction · %',0,200,50,10),integer('Rounds',1,8,2),integer('Check day · people',0,20,4)],(x,y,r,n,test)=>{
 const rows=[]
 for(let i=0;i<n;i++){const z=x+(y-x)*r/100;rows.push(f(x)+' + ('+y+' − '+f(x)+') × '+r/100+' ≈ '+f(z));x=z}
 return [['Prediction',f(x),'Check error',f(Math.abs(test-x))],rows.join('\n'),'Check error is distance from '+test+', ignoring the sign. '+(Math.abs(test-x)>Math.abs(y-x)?'The estimate fits the training day more closely than the unseen day.':'The estimate is at least as close to the check day as to the training day.'),
 'This is a one-number model with a squared-error update. Two days cannot establish future accuracy. Values are rounded for display.']
}]
labs.neuron=['A single artificial neuron','When should the lamp switch on?',[
 select('Dark',['No','Yes'],1),select('Occupied',['No','Yes'],1),integer('Darkness weight',-2,2,1),integer('Presence weight',-2,2,1),integer('Threshold',-3,4,2)],(a,b,u,v,t)=>{
 const score=a*u+b*v-t
 return [['Net score',String(score),'Lamp',score>=0?'On':'Off'],a+' × '+u+' + '+b+' × '+v+' − '+t+' = '+score,
 score>=0?'The inputs meet the threshold. Test daylight with someone present to check for a false alarm.':'The inputs fall short by '+(-score)+'. Check whether a missing signal or a weak weight caused it.',
 'This step rule makes one yes/no decision. Real networks often combine smooth responses across layers and learn weights from examples.']
}]
labs.search=['Search an ordered stack','Does halving always win?',[
 integer('Tickets',1,63,7),integer('Target number',1,64,6)],(n,k)=>{
 const path=[]
 let lo=1,hi=n
 while(lo<=hi){const m=Math.floor((lo+hi)/2);path.push(m);if(m===k)break;if(m<k)lo=m+1;else hi=m-1}
 const linear=Math.min(n,k)
 return [['Linear checks',String(linear),'Binary checks',String(path.length)],'Linear · 1 through '+linear+'\nBinary · '+path.join(' → '),k>n?'No tickets remain in range. The number is absent.':'Found '+k+'. '+(linear<path.length?'This target is near the front. Starting there pays off.':'Each wrong middle rules out a whole region.'),
 'Assumes sorted tickets and direct access by position. Sorting first or walking a linked list can outweigh saved comparisons.',[linear/n,path.length/n]]
}]
labs.index=['Database index','Is an extra guide always worth reading?',[
 integer('Rows',1,1000,100),integer('Rows per page',1,50,10),integer('Choices per guide page',2,20,10)],(n,r,b)=>{
 let pages=Math.ceil(n/r),levels=[pages]
 while(levels.at(-1)>1)levels.push(Math.ceil(levels.at(-1)/b))
 return [['Scan',pages+' reads','With guide',levels.length+' reads'],n+' ÷ '+r+' rounded up = '+pages+' data pages\nPages per level · '+levels.join(' → '),
 'Group pages in sets of up to '+b+' repeatedly until one root remains. Read one page per level from root to record. '+(pages>levels.length?'The guide skips unrelated data.':'A scan is just as cheap or cheaper for this small table.'),
 'Assumes a packed tree, a unique last row, no cached pages and one record per query result. Maintaining an index adds work to writes.',[1,levels.length/pages]]
}]
bindings.gpu=bindings.cuda=['gpu']
bindings['machine-learning']=bindings.training=bindings['linear-regression']=['learn']
bindings['neural-network']=bindings['deep-learning']=['neuron']
bindings.algorithms=bindings['data-structures']=['search']
bindings.database=bindings.sqlite=bindings.postgresql=['index','search']
