import {profiles} from './ecosystems.js'
import {gitView} from './gitbook.js'
import {commands,rights,compare,search} from './commands.js'
import {modes,fresh,execute} from './sandbox.js'
import {developers} from './developer.js'
export function el(parent,tag,value='',cls=''){
 const e=document.createElement(tag);e.textContent=value;e.className=cls;parent.append(e);return e
}
export function btn(p,t,f,cls=''){const e=el(p,'button',t,cls);e.type='button';e.onclick=f;return e}
export function link(p,t,url){let e=el(p,'a',t);e.href=url;if(url.startsWith('https:')){e.target='_blank';e.rel='noopener noreferrer'}return e}
export function select(p,title,values,change){const s=el(p,'select');s.setAttribute('aria-label',title);for(const v of values)s.add(new Option(v||title,v));s.onchange=()=>change(s.value);return s}
export function copy(p,t){return btn(p,'Copy',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Select text to copy'}setTimeout(()=>b.textContent='Copy',2000)})}
export function color(p,t){t.split(/(\s+)/).forEach((word,i)=>el(p,'span',word,i===0?'verb':/^[-/]/.test(word)?'flag':''))}
const panel=()=>document.getElementById('terminal')
const destination=(section,id)=>'#terminal/'+section+(id==null?'':'/'+id)
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
const go=(tab,id)=>{location.hash=destination(tab,id)}
const filters={},sessions={}
let query='',lastMode='Bash'
function block(p,t,v){el(p,'h3',t);el(p,'p',v)}
function input(p,h,f){const e=el(p,'input');e.type='search';e.placeholder=h;e.setAttribute('aria-label',h);e.oninput=()=>f(e.value);return e}
function trace(p,steps){
 const deck=el(p,'div','','trail'),tip=el(p,'p','','tip')
 function show(i){[...deck.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));tip.textContent=steps[i][1]}
 steps.forEach(([label],i)=>btn(deck,(i+1)+'  '+label,()=>show(i)))
 show(0)
}
function intro(host){
 el(host,'h2','What happens when you press Enter?')
 el(host,'p','A command is a written request. Try listing the contents of a folder. Follow the request by selecting each stage.')
 trace(host,[['Terminal','Your keyboard sends “ls” and Enter to the program in this window. Windows Terminal is one possible window.'],['Shell','Bash reads the first word. It checks its own commands and shortcuts before looking for an external tool. CMD would normally expect dir instead.'],['PATH','The shell searches a list of folders. It might find the executable file /usr/bin/ls. A missing program or wrong search path can cause “command not found”.'],['System','The operating system starts the program as a running task called a process. It checks your right to read the folder.'],['Result','The program sends file names to standard output. Errors have a separate channel. The shell gets an exit code and usually shows a prompt again.']])
 const row=el(host,'div','','actions')
 link(row,'Try a command →',destination('practice'));link(row,'Terminal walkthrough','#lesson/terminal')
 el(host,'h2','Choose your starting point')
 const list=el(host,'div','','topics')
 for(const d of developers){const a=link(list,'','#lesson/'+slug(d.name));el(a,'strong',d.name);el(a,'span',d.question)}
}
function explain(host,r){
 host.replaceChildren();host.dataset.source=r.example
 el(host,'small',[r.tool,r.category,r.level].join('   /   '))
 el(host,'h2',r.why)
 const code=el(host,'div','','snippet');color(el(code,'code'),r.example)
 if(!/unregister|^rm |^del |remove-item|shutdown|terminate|reset|set-version|taskkill|^wsl --install/i.test(r.example))copy(code,r.example)
 el(host,'p',r.origin,'dim')
 trace(host,[['How it works',r.how],['What to expect',r.result],['If it fails',r.fix]])
 if(r.tool==='Git'){const [from,to]=gitView[r.example.split(' ')[1]];el(host,'small','Example history · letters identify saved snapshots');trace(host,[['Before',from],['After',to]])}
 const context=el(host,'details');el(context,'summary','First time using '+r.tool+'?')
 profiles[r.tool].forEach(x=>el(context,'p',x))
 const a=el(host,'div','','actions')
 link(a,r.tool+' guide',destination('tools',encodeURIComponent(r.tool)))
 const target=Object.keys(modes).find(k=>k===r.tool&&modes[k].includes(r.example))
 if(target)link(a,'Practise in '+target,destination('practice',encodeURIComponent(target)+'/'+r.id))
 link(a,'Reference ↗',r.url)
 let q=el(host,'details');el(q,'summary','Read the command from left to right')
 el(q,'p','The first word usually names a program or a command inside the shell. The remaining words give instructions, names or values. Quotes keep words together. A dash often marks an option. Each program defines its own rules. A vertical bar passes results to another command.')
 el(q,'p',r.how)
 const check=el(host,'details');el(check,'summary','Predict the result, then check yourself');el(check,'p',r.result);el(check,'p',r.fix)
 practiceQuestion(host,r);el(host,'h3','Explore related commands')
 const related=commands.filter(x=>x!==r&&(r.tool===x.tool||r.category===x.category)).sort((x,y)=>Number(y.category===r.category)+Number(y.tool===r.tool)-Number(x.category===r.category)-Number(x.tool===r.tool)).slice(0,4)
 for(const x of related)btn(host,x.example,()=>pick(x),'rel')
}
function pick(r){query='';for(const k in filters)delete filters[k];go('reference',r.id)}
function book(host,id){
 const bar=el(host,'div','','filters')
 const find=input(bar,'Find a command or a task',x=>{query=x;draw()});find.value=query
 for(const [key,label]of [['os','Platform'],['tool','Shell or tool'],['category','Task'],['level','Difficulty']]){
 const s=select(bar,label,['',...new Set(commands.map(r=>r[key]).sort())],v=>{filters[key]=v;draw()});s.value=filters[key]||''
 }
 btn(bar,'Clear filters',()=>{query='';Object.keys(filters).forEach(k=>delete filters[k]);host.replaceChildren();book(host)})
 const layout=el(host,'div','','spread'),aside=el(layout,'div'),count=el(aside,'small'),list=el(aside,'div','','entries'),view=el(layout,'article')
 function draw(preferred){
 let hits=search(query,filters)
 if(/^\d+$/.test(preferred)&&commands[preferred]&&!hits.includes(commands[preferred])){hits=search('');find.value=query='';for(const k in filters)delete filters[k];bar.querySelectorAll('select').forEach(e=>e.value='')}
 count.textContent=hits.length+' examples · alphabetical within matches';list.replaceChildren();view.replaceChildren()
 if(!hits.length){window.history.replaceState(window.history.state,'',destination('reference'));el(view,'p','No match. Remove a filter or try a task such as “copy”.');return}
 let chosen=hits.find(x=>String(x.id)===preferred)||hits[0]
 function focus(r){chosen=r;explain(view,r);for(const b of list.children)b.setAttribute('aria-pressed',b.dataset.id===String(r.id));window.history.replaceState(window.history.state,'',destination('reference',r.id))}
 for(const r of hits){
 const b=btn(list,'',()=>focus(r));b.dataset.id=r.id;el(b,'code',r.name);el(b,'small',r.tool)
 }
 focus(chosen)
 const active=list.querySelector('[aria-pressed=true]');list.scrollTop=active.offsetTop-list.offsetTop
 }
 draw(id)
}
function comparisons(host){
 const box=input(host,'Find an operation or command',render),list=el(host,'div')
 function render(q){list.replaceChildren();for(const row of compare.filter(r=>r.join(' ').toLowerCase().includes(q.toLowerCase()))){
 let a=el(list,'article');el(a,'h3',row[0]);let rowEl=el(a,'div','','compare')
 ;['CMD','PowerShell','Bash'].forEach((t,i)=>{let b=el(rowEl,'div');el(b,'small',t);el(b,'code',row[i+1])});el(a,'p',row[4])
 }if(!list.children.length)el(list,'p','No match. Try files or folder.')}
 render(box.value)
}
function licenses(host,id){
 el(host,'h2','Who can change or share software?')
 el(host,'p','A license gives permission under stated conditions. Price, access to the instructions and permission to share are separate questions. Check the exact version and terms before distributing software.')
 const form=el(host,'div','','filters'),pickers=[]
 for(const def of [id||'Open-source software','Source-available software']){
 const s=select(form,'Compare model '+(pickers.length+1),rights.map(r=>r.name),render);s.value=def;pickers.push(s)}
 const panels=el(host,'div','','rights')
 function render(){panels.replaceChildren();for(const s of pickers){const r=rights.find(r=>r.name===s.value)||rights[0],a=el(panels,'article');el(a,'small',r.group);el(a,'h2',r.name);el(a,'p',r.meaning);block(a,'Example',r.example);block(a,'Permissions',r.permissions);block(a,'Watch for',r.limit);link(a,'Read the source ↗',r.url)}}
 render()
 for(const g of new Set(rights.map(r=>r.group))){el(host,'h3',g);for(const r of rights.filter(r=>r.group===g))btn(host,r.name,()=>{pickers[0].value=r.name;render();form.scrollIntoView({block:'center'})},'rel')}
}
function practice(host,requested,key){
 const mode=Object.hasOwn(modes,requested)?requested:lastMode;lastMode=mode
 const session=sessions[mode]??={state:fresh(),log:[],step:0}
 const examples=modes[mode],top=el(host,'div','','actions')
 select(top,'Simulation environment',Object.keys(modes),v=>go('practice',encodeURIComponent(v))).value=mode
 btn(top,'Reset this lab',()=>{delete sessions[mode];host.replaceChildren();practice(host,mode)})
 el(host,'p','Simulation only · Sample files and simplified output. No access to your computer, accounts or network. Real removal and overwrite commands can destroy data.','dim')
 const grid=el(host,'div','','practice'),left=el(grid,'div'),right=el(grid,'article')
 const guide=el(left,'div','','mission'),screen=el(left,'div','','screen'),log=el(screen,'div','','history')
 log.setAttribute('role','log')
 const form=el(screen,'form'),marker=el(form,'label');marker.htmlFor='line'
 const line=el(form,'input');line.id='line';line.setAttribute('aria-label','Command');line.autocomplete='off';line.spellcheck=false;line.maxLength=240
 el(form,'button','Run').type='submit'
 const preview=el(left,'code','','hint')
 const below=el(left,'div','','suggestions')
 for(const x of examples)btn(below,x,()=>fill(x))
 let index=session.log.length
 function fill(x){line.value=x;line.focus();hint()}
 function hint(){preview.replaceChildren();if(line.value)color(preview,line.value);else preview.textContent='↑ ↓ history · Tab to complete a partial command'}
 line.oninput=hint
 line.onkeydown=e=>{
 if(e.key==='Tab'&&line.value&&!e.shiftKey){const hit=examples.find(x=>x.startsWith(line.value)&&x!==line.value);if(hit&&!examples.includes(line.value)){e.preventDefault();fill(hit)}}
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();index=Math.max(0,Math.min(session.log.length,index+(e.key==='ArrowUp'?-1:1)));fill(session.log[index]?.cmd||'')}
 }
 form.onsubmit=e=>{e.preventDefault();const cmd=line.value.trim();if(!cmd)return
 if(/^(rm |del |remove-item |rmdir )|>/.test(cmd.toLowerCase())&&!/-whatif/i.test(cmd)&&!confirm('This changes only the virtual files. A real command could delete or overwrite data. Continue in the lab?'))return
 const before=session.state,r=execute(before,cmd,mode)
 session.state=r.state
 if(r.ok&&examples[session.step]===cmd)session.step++
 if(r.ok&&/^(clear|cls|clear-host)$/i.test(cmd))session.log=[]
 session.log.push({cmd,out:r.out,ok:r.ok});if(session.log.length>50)session.log.shift()
 index=session.log.length;line.value='';hint();render(before);line.focus()
 }
 function render(before){
 const s=session.state,next=examples[session.step]
 guide.replaceChildren();el(guide,'small',next?'Guided run · '+(session.step+1)+' / '+examples.length:'Sequence complete · Experiment freely')
 if(next){const rec=commands.find(r=>r.example===next)
 el(guide,'p',rec?.why||'Predict what will change in the workspace, then run the next instruction.');btn(guide,'Load  '+next,()=>fill(next))}
 log.replaceChildren()
 for(const x of session.log){color(el(log,'code'),x.cmd);el(log,'pre',x.out||'✓ No printed output',x.ok?'':'bad')}
 marker.textContent=(s.venv?'(.venv) ':'')+(['CMD','PowerShell','WSL'].includes(mode)?'C:'+s.cwd.replaceAll('/','\\')+'>':s.cwd+' $')
 log.scrollTop=log.scrollHeight
 right.replaceChildren();el(right,'small','Virtual workspace')
 if(mode==='Git'){
 const g=s.git;el(right,'h3',g?'Branch · '+g.branch:'No repository yet')
 if(g){const latest=g.branches[g.branch].at(-1)?.snapshot||{}
 for(const [label,content]of [['Working file',s.files],['Staging area',g.index],['Last commit',latest]])block(right,label,content['/lab/notes.txt']??'No notes saved here')
 for(const [branch,list]of Object.entries(g.branches))el(right,'p',branch+' → '+(list.map(c=>c.title.split(' ')[0]).join(' → ')||'empty'),'tip')
 }}
 if(mode==='SQLite'){block(right,'Saved balances',(s.balances||[80,40]).join(' + '));if(s.draft)block(right,'Uncommitted changes',s.draft.join(' + '));el(right,'p','Each row is account number | amount. BEGIN starts a transaction. ROLLBACK cancels it. COMMIT saves both amounts as they are. This tiny table is a simulation.')}
 if(mode==='Docker')block(right,'Image → containers',(s.image?'hello-world':'No image')+' → '+s.containers.length+' retained')
 if(mode==='WSL')block(right,'Windows → Ubuntu',s.distro)
 el(right,'h3','Files and folders')
 for(const k of new Set([...Object.keys(s.files),...Object.keys(before?.files||{})])){
 if(k==='/')continue
 const change=!before?'':!(k in s.files)?'− removed ':!(k in before.files)?'+ added ':before.files[k]!==s.files[k]?'~ edited ':''
 let d=el(right,'details','',change?'change':'');el(d,'summary',change+k+(s.files[k]===null?'/':''))
 if(before&&change&&typeof before.files[k]==='string')el(d,'pre','Before · '+before.files[k])
 el(d,'pre',s.files[k]===null?'Folder':s.files[k]??'Removed')
 }
 if(before&&before.cwd!==s.cwd)el(right,'p',before.cwd+' → '+s.cwd)
 const last=session.log.at(-1),record=commands.find(r=>r.example===last?.cmd)
 if(last&&record)block(right,'What happened',last.ok?record.how:record.fix)
 }
 render();hint();if(/^\d+$/.test(key)&&commands[key]&&examples.includes(commands[key].example))fill(commands[key].example)
}
export function lab(){
 const host=panel();host.replaceChildren()
 const [,tab,key,id]=location.hash.slice(1).split('/')
 el(host,'small','CORTEX   /   DEVELOPER SYSTEMS')
 el(host,'h1','Terminal lab')
 const menu=el(host,'div','','actions')
 const pages={learn:['Start here',intro],tools:['Tools',ecosystem],reference:['Commands',book],practice:['Practice',practice],compare:['Compare',comparisons],cases:['Scenarios',challenges],licenses:['Open source',licenses]}
 const active=Object.hasOwn(pages,tab)?tab:'learn'
 for(const [k,[label]]of Object.entries(pages))link(menu,label,destination(k)).classList.toggle('current',k===active)
 let decoded;try{decoded=key&&decodeURIComponent(key)}catch{}
 pages[active][1](el(host,'div','','labBody'),decoded,id)
}
function ecosystem(host,key){
 el(host,'h2','Where does a command come from?')
 el(host,'p','A shell can handle a word itself, or find a separate program you installed. A package manager gets software. A runtime runs code. A service can carry out a job on another computer.')
 const form=el(host,'div','','filters'),items=Object.keys(profiles).sort()
 const choose=select(form,'Explore a tool',items,v=>go('tools',encodeURIComponent(v)))
 const tool=items.includes(key)?key:'Node.js';choose.value=tool
 const [purpose,map,reason]=profiles[tool]
 const body=el(host,'article')
 el(body,'h2',tool)
 el(body,'p',purpose)
 const graph=el(body,'ol','','diagram')
 for(const step of map.split(' → '))el(graph,'li',step)
 block(body,'A decision to check',reason)
 const entries=commands.filter(c=>c.tool===tool)
 block(body,'What you need',entries[0].origin)
 el(body,'h3','Explore the commands')
 for(const r of entries)btn(body,r.example,()=>pick(r),'rel')
 block(body,'If you get stuck',entries[0].fix)
 link(body,'Read the tool documentation ↗',entries[0].url)
}
function practiceQuestion(host,r){
 const d=el(host,'details');el(d,'summary','Challenge · choose the matching instruction')
 el(d,'p',r.why)
 const choices=commands.filter(x=>x!==r&&x.why!==r.why&&(x.tool===r.tool||x.category===r.category)&&x.example.split(' ').slice(0,2).join(' ')!==r.example.split(' ').slice(0,2).join(' ')).slice(0,2)
 if(!choices.length)choices.push(commands[(r.id+1)%commands.length])
 choices.splice(r.id%(choices.length+1),0,r)
 const row=el(d,'div','','actions'),message=el(d,'p');message.setAttribute('role','status')
 for(const x of choices)btn(row,x.example,()=>{message.textContent=x===r?'Correct. '+r.how:'That example has a different goal. '+x.why+' Try again.'})
}
import {cases} from './challenges.js'
function challenges(host,key){
 const i=cases[Number(key)]?Number(key):0,r=cases[i]
 const selectCase=select(host,'Choose a scenario',cases.map(x=>x.title),v=>go('cases',cases.findIndex(x=>x.title===v)))
 selectCase.selectedIndex=i
 const story=el(host,'article');el(story,'small','CASE '+(i+1)+' / '+cases.length)
 el(story,'h2',r.task)
 const answers=el(story,'div','','actions'),explain=el(story,'p');explain.setAttribute('role','status')
 for(const [j,a]of [r.a,r.b].entries())btn(answers,a,()=>{explain.textContent=(j===r.correct?'Correct. ':'Reconsider. ')+r.why})
 if(i===0){const count=el(story,'p');let field=input(story,'Text to measure',v=>{count.textContent='UTF-8 · '+new TextEncoder().encode(v).length+' bytes    /    UTF-16 · '+v.length*2+' bytes without a file marker'});field.value='Café';field.oninput()}
 if(i===6||i===8||i===13){
 const output=el(story,'p','','tip'),row=el(story,'div','','actions')
 if(i===6){const orders=new Set();let n=0;for(const repeat of [true,false])btn(row,repeat?'Send order A':'Send with a fresh key',()=>{orders.add(repeat?'A':++n);output.textContent=orders.size+' recorded order(s) · '+[...orders].join(', ')})}
 if(i===8)for(const all of [true,false])btn(row,all?'Crash with rollback':'Crash after separate save',()=>output.textContent=all?'80 + 40 = 120 · original balances restored':'60 + 40 = 100 · 20 missing')
 if(i===13)for(const project of [true,false])btn(row,project?'Project first':'System first',()=>{const paths=['/lab/.venv/bin','/usr/bin'];if(!project)paths.reverse();output.textContent='PATH='+paths.join(':')+' → '+paths[0]+'/python'})
 }
 const row=el(host,'div','','actions');link(row,'Explore the lesson','#lesson/'+r.id);link(row,'Next case →',destination('cases',(i+1)%cases.length))
}
