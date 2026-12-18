// Optional single-user development server. Never serve the source directory.
import {format} from 'node:url'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.md':'text/markdown','.svg':'image/svg+xml'}
export function gateway({base,model,key,port=8791,request=fetch}){
 const host='127.0.0.1:'+port
 const url=new URL(base||format({protocol:'http',hostname:'127.0.0.1',port:11434,pathname:'/v1/'}))
 const local=['127.0.0.1','localhost','[::1]'].includes(url.hostname)
 if(!local&&(url.protocol!=='https:'||!key))throw Error('Remote providers require HTTPS and a server key')
 if(url.username||url.password||url.search||url.hash)throw Error('Use a clean provider URL')
 let calls=[],active=false
 return createServer(async(req,res)=>{
 const reply=(code,value)=>{res.writeHead(code,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(value))}
 if(req.headers.host!==host)return reply(403,{})
 if(req.url!=='/api/mentor'){
 const file=req.url.split('?')[0].slice(1)||'index.html',type=types[extname(file)]
 if(req.method!=='GET'||!type||!/^[-\w.]+$/.test(file))return reply(404,{})
 try{const data=await readFile(new URL('./dist/'+file,import.meta.url));res.writeHead(200,{'Content-Type':type,'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'});return res.end(data)}catch{return reply(404,{})}
 }
 if(req.method==='GET')return reply(200,{enabled:!!model})
 if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return reply(403,{})
 if(!model)return reply(503,{})
 calls=calls.filter(t=>Date.now()-t<3600000)
 if(active||calls.length>=24||calls.filter(t=>Date.now()-t<60000).length>=4)return reply(429,{})
 active=true
 try{
 let raw='';req.setEncoding('utf8')
 for await(const s of req){raw+=s;if(raw.length>20000)return reply(413,{})}
 let payload
 try{payload=JSON.parse(raw);const data=JSON.parse(payload.body);if(typeof data.question!=='string'||!data.question.trim()||data.question.length>1200||typeof payload.guide!=='string'||payload.guide.length>1200)throw Error()}catch{return reply(400,{})}
 calls.push(Date.now())
 const r=await request(url.href.replace(/\/$/,'')+'/chat/completions',{method:'POST',redirect:'error',signal:AbortSignal.timeout(80000),headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({model,max_tokens:650,messages:[{role:'system',content:payload.guide},{role:'user',content:payload.body}]})})
 if(!r.ok)return reply(502,{})
 const answer=(await r.json()).choices?.[0]?.message?.content
 return typeof answer==='string'&&answer.trim()?reply(200,{answer:answer.slice(0,8000)}):reply(502,{})
 }catch{return reply(502,{})}finally{active=false}
 })
}
if(process.argv[1]===new URL(import.meta.url).pathname)gateway({base:process.env.CORTEX_BASE,model:process.env.CORTEX_MODEL,key:process.env.CORTEX_API_KEY}).listen(8791,'127.0.0.1')
