const paths={
 'Open a browser':['SSD|The loader maps the browser executable and shared libraries. Only the pages actually needed must enter memory.','RAM|The process gets a virtual address space. The kernel maps working pages to physical memory.','CPU|A thread runs startup instructions while other workers can wait for files.','GPU|The graphics system prepares the first window.','Display|The panel shows a new browser window.'],
 'Run Python':['Keyboard|Pressing Enter delivers a line to the shell.','SSD|The system locates the interpreter and reads the source.','RAM|The interpreter keeps compiled instructions and objects in working memory.','CPU|Machine instructions implement Python operations.','Display|The terminal draws the output.'],
 'Play a game':['SSD|The game reads textures and level data.','RAM|Recently used assets remain ready for reuse.','CPU|Game logic updates positions and prepares drawing commands.','GPU|Many lanes shade pixels in parallel.','Cooling|Sustained work generates heat. Cooling influences sustained clocks.','Display|The completed frame becomes visible on a refresh.'],
 'Download a file':['Motherboard|A network adapter receives packets and can transfer data to memory.','RAM|Buffers hold bytes while the OS reconstructs ordered data.','CPU|The application checks the reply and requests a file write.','SSD|The file system schedules storage writes. A completed download can still have buffered writes.'],
 'Watch video':['Motherboard|A network connection supplies compressed segments.','RAM|Buffered segments cover temporary gaps.','GPU|A video decoder may reconstruct frames in hardware. Other systems use software.','Display|The player presents frames according to timestamps.'],
 'Switch applications':['CPU|A scheduler pauses a running thread and saves its register state.','RAM|Each application keeps its own address mappings.','CPU|A new thread resumes with its saved registers and instruction position.','Display|A compositor combines updates into a desktop.'],
 'Run a local model':['SSD|Read model weights from a file.','RAM|A CPU runtime maps or loads weights. It also needs temporary buffers.','GPU|If supported, selected layers can run in GPU memory. Data movement can become a bottleneck.','CPU|The runtime selects a token and prepares the next step.','Display|The application streams generated text.'],
 'Run short of RAM':['RAM|Active pages compete for frames. The kernel first looks for reclaimable memory.','SSD|Some cold pages may be written to swap. Clean file pages can be discarded.','CPU|A later access to an absent page triggers a fault. The scheduler can run other work during a wait.','RAM|If the missing pages keep changing, repeated transfers can dominate useful work.']
}
export function trips(host,scene,controller){
 host.replaceChildren()
 const select=document.createElement('select');select.setAttribute('aria-label','Laptop scenario')
 for(const key of Object.keys(paths))select.add(new Option(key,key))
 const note=document.createElement('p'),buttons=document.createElement('div')
 host.append(select,note,buttons)
 function load(){
 buttons.replaceChildren();const rows=paths[select.value]
 note.textContent='Choose a component to trace this example. The model groups related functions and simplifies physical placement.'
 rows.forEach((r,i)=>{
 const [label,body]=r.split('|'),b=document.createElement('button')
 b.className='outline';b.textContent=(i+1)+' · '+label
 b.onclick=()=>{
 controller.stop();scene.orbit=false
 const j=scene.model.parts.findIndex(p=>p.name===label),p=scene.model.parts[j]
 if(p){scene.active=j;scene.focusAt(p.pos.map((x,k)=>x+p.spread[k]*scene.explode),1.35)}
 note.textContent=body
 for(const item of buttons.children)item.setAttribute('aria-pressed',String(item===b))
 }
 buttons.append(b)
 })
 }
 select.onchange=load;load()
}
