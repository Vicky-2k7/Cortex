// Browser entries carry an application index, never an external return URL.
const native=window.history
const key='cortex.visit.'
let cursor=native.state?.cx??{session:crypto.randomUUID(),position:0}
let restoring=true,frame=0
const storage=(k,fallback)=>{try{return JSON.parse(sessionStorage.getItem(k))??fallback}catch{return fallback}}
const save=(k,x)=>{try{sessionStorage.setItem(k,JSON.stringify(x))}catch{}}
const end=()=>storage(key+cursor.session,cursor.position)
const slot=()=>key+cursor.session+'.'+cursor.position
const get=id=>document.getElementById(id)
const remember=()=>{
 if(restoring)return
 const filters=['catalogDomain','catalogStatus','catalogSearch'].map(id=>get(id).value)
 const open=[...document.querySelectorAll('.page.active details')].flatMap((e,i)=>e.open?[i]:[])
 save(slot(),{y:scrollY,filters,open})
}
function arrows(){
 get('backBtn').textContent=cursor.position?'‹ Back':'‹ Parent category'
 get('backBtn').hidden=!cursor.position&&document.body.dataset.page!=='explorer'
 get('forwardBtn').hidden=cursor.position>=end()
}
export function enterRoute(hash){
 if(restoring)return
 if(hash!==location.hash){
 cursor={session:cursor.session,position:cursor.position+1}
 save(key+cursor.session,cursor.position)
 native.pushState({cx:cursor},'',hash)
 save(slot(),null)
 }
 arrows();window.scrollTo(0,0)
}
export function bindNavigation(render,parent){
 native.scrollRestoration='manual'
 const draw=()=>{
 restoring=true
 if(native.state?.cx)cursor=native.state.cx
 else if(!first){cursor={session:cursor.session,position:cursor.position+1};save(key+cursor.session,cursor.position);save(slot(),null)}
 native.replaceState({cx:cursor},'',location.hash||'#roadmap')
 const old=storage(slot(),null)
 if(old) ['catalogDomain','catalogStatus','catalogSearch'].forEach((id,i)=>get(id).value=old.filters[i])
 render(location.hash.slice(1))
 if(old)document.querySelectorAll('.page.active details').forEach((el,i)=>el.open=old.open.includes(i))
 arrows()
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{window.scrollTo(0,old?.y||0);restoring=false})
 first=false
 }
 let first=true
 get('backBtn').onclick=()=>cursor.position?native.back():parent()
 get('forwardBtn').onclick=()=>{if(cursor.position<end())native.forward()}
 document.addEventListener('click',remember,true)
 document.addEventListener('change',remember,true)
 window.addEventListener('pagehide',remember)
 let timer
 window.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(remember,120)},{passive:true})
 window.addEventListener('popstate',draw)
 draw()
}
