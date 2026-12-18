import {commands,search,compare,rights} from '../dist/commands.js'
import {profiles} from '../dist/ecosystems.js'
import {gitView} from '../dist/gitbook.js'
import {modes,execute,fresh} from '../dist/sandbox.js'
import {developers} from '../dist/developer.js'
import {byId,lessons} from '../dist/data.js'
import {cases} from '../dist/challenges.js'
import {retrieve} from '../dist/mentor.js'
import {gateway} from '../gateway.mjs'
import {Readable} from 'node:stream'
import assert from 'node:assert/strict'
let pass=0,steps=0
function check(condition,label){assert(condition,label);pass++}
for(const r of commands){
 check(['why','how','example','result','fix','category','level','origin'].every(k=>r[k]?.trim())&&new URL(r.url).protocol==='https:',r.example)
 check(search(r.example,{tool:r.tool}).includes(r),r.example)
 check(profiles[r.tool]?.length===3,r.tool)
 if(r.tool==='Git')check(gitView[r.example.split(' ')[1]]?.length===2,r.example)
}
for(const r of rights)check(r.permissions&&r.meaning&&r.limit&&r.example&&new URL(r.url).protocol==='https:',r.name)
for(const d of developers)check(lessons.some(l=>l.record===d)&&d.advanced&&d.challenge,d.name)
for(const s of cases)check(byId[s.id]&&s.why&&[0,1].includes(s.correct),s.title)
for(const row of compare)check(row.length===5,row[0])
for(const [m,lines]of Object.entries(modes)){
 let s=fresh()
 for(const l of lines){const r=execute(s,l,m);check(r.ok,m+' '+l+': '+r.out);s=r.state;steps++}
 if(m==='Git')check(s.git.branch==='main'&&s.git.branches.main.length===2&&s.files['/lab/notes.txt']==='updated','merge')
 if(m==='Node.js')check(s.files['/lab/dist/index.html'],'script')
 if(m==='Docker')check(s.image&&s.containers.length===1,'retained')
 if(m==='SQLite')check(!s.draft&&s.balances[0]===80,'rollback')
 if(m==='WSL')check(s.distro==='Stopped','shutdown')
 if(m==='Python')check(!s.venv&&s.installed.includes('requests'),'environment')
 for(const bad of ['rm -rf /','invalid','cat missing','cd nowhere','git push origin main','node -e x']){const before=JSON.stringify(s);check(!execute(s,bad,m).ok&&JSON.stringify(s)===before,m+' should reject '+bad)}
}
let s=fresh()
for(const l of ['git init','git add notes.txt','echo changed > notes.txt','git commit -m "first"'])s=execute(s,l,'Git').state
check(s.git.branches.main[0].snapshot['/lab/notes.txt']!==s.files['/lab/notes.txt'],'index isolation')
check(!execute(fresh(),'npm run dev','Node.js').ok,'missing tool')
check(execute(fresh(),'Remove-Item notes.txt -WhatIf','PowerShell').state.files['/lab/notes.txt'],'preview')
check(retrieve('simpler','#lesson/rag')[0].title==='RAG','context')
check(retrieve('npm run dev','#terminal/reference/'+commands.find(x=>x.example==='npm run dev').id)[0].title==='npm run dev','command context')
for(const l of lessons)check(retrieve('this','#lesson/'+l.id)[0].url==='#lesson/'+l.id,l.id)
// Transport contract only. No real provider or network.
const server=gateway({model:'test',request:async(url,opts)=>{check(url.endsWith('/chat/completions')&&JSON.parse(opts.body).max_tokens===650,'gateway bounds');return Response.json({choices:[{message:{content:'transport test'}}]})}})
const host='127.0.0.1:8791',origin='http://'+host
async function call(value,from=origin){
 const req=Object.assign(Readable.from([value]),{method:'POST',url:'/api/mentor',headers:{host,origin:from,'content-type':'application/json'}})
 let code;await server.listeners('request')[0](req,{writeHead(x){code=x},end(){}});return code
}
const valid=JSON.stringify({guide:'test',body:JSON.stringify({question:'test'})})
check(await call(valid,'https://example.com')===403,'reject foreign origin')
check(await call('')===400,'invalid body')
check(await call('x'.repeat(21000))===413,'size')
for(let i=0;i<4;i++)check(await call(valid)===200,'transport stub')
check(await call(valid)===429,'rate limit')
console.log({pass,steps,examples:commands.length,rights:rights.length,tools:Object.keys(profiles).length,modes:Object.keys(modes).length,scenarios:cases.length})
