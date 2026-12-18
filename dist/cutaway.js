export function cutaway(panel,go,state,el,terminal){
 const frame=el(panel,'div');frame.className='machineView'
 const pc=el(frame,'div');pc.className='deskPC'
 const screen=el(pc,'div');screen.className='screenPC'
 const top=el(screen,'strong'),body=el(screen,'div'),foot=el(screen,'small')
 const keys=el(pc,'div');keys.className='keyDeck'
 const status=el(panel,'p')
 state.folders??=[]
 let name=state.target||'Projects',field
 if(terminal){
 el(panel,'small','Practice only · mkdir followed by a simple folder name. Nothing on your device changes.')
 const form=el(panel,'form')
 field=el(form,'input');field.setAttribute('aria-label','Practice command');field.value='mkdir '+name
 el(form,'button','Trace command')
 field.oninput=()=>{go(0);top.textContent='Bash · Home';body.textContent='$ '+field.value;foot.textContent='Awaiting Enter'}
 form.onsubmit=e=>{
 e.preventDefault()
 const m=/^mkdir\s+([A-Za-z][\w-]{0,23})$/.exec(field.value.trim())
 if(!m){go(0);body.textContent='$ '+field.value;status.textContent='Use mkdir, a space and one name beginning with a letter. This practice accepts letters, digits, underscores and hyphens.';return}
 if(state.folders.includes(m[1])){go(0);status.textContent='Already exists · exit 1. The original folder remains. Try another name.';return}
 state.target=name=m[1];go(0,true)
 }
 el(panel,'button','Reset practice folder',()=>{state.folders=[];state.target=name='Projects';field.value='mkdir '+name;go(0)})
 const link=el(panel,'a','Practise more commands');link.href='#terminal/practice'
 }else el(panel,'button','Open browser',()=>go(0,true))
 return {draw(i,row){
 const stage=terminal?(i<3||i===11?0:i<8?1:2):(i<2||i===12?0:i<7||i===9||i===10?1:2)
 pc.dataset.focus=stage
 top.textContent=stage===2?'CPU   •   working memory':stage===1?'Operating system':terminal?'Bash   /   Home':'Desktop   /   Browser'
 body.replaceChildren()
 const tile=(s,active)=>{const t=el(body,'span',s);if(active)t.className='hotTile'}
 if(terminal){
 if(i>=8&&!state.folders.includes(name))state.folders.push(name)
 if(!stage)tile('$ mkdir '+name,true)
 else if(stage===1){tile('mkdir',i<6);tile(name,i===4);tile(['','','','Bash','Name + argument','PATH → /usr/bin/mkdir','System call','Check Home access'][i],i>=5)}
 else {tile('CPU · compare / store',i===9);tile('RAM · directory data',i!==9);tile('Drive · write may wait',i===10)}
 foot.textContent='Files  /  Home   '+(state.folders.length?'📁 '+state.folders.join(' · 📁 '):'(empty)')+(i===11?'   ·   exit 0':'')
 }else{
 if(!stage){tile(i===12?'Page loaded ✓':'↗ Browser',true);tile('Music · playing');tile('Download · '+(i===12?'74':'28')+'%')}
 else if(stage===1){tile(i===9?'Browser · waiting':i===10?'Browser · ready':'Browser process',i<5);tile(i===9?'Music · running':'Music · ready',i===9);tile(i===4?'Stack · draw()':i===6?'Core 1 · slot 1':i===3?'UI + worker':'Run queue',i>=3&&i!==9)}
 else{tile('Core 1 · register '+(i===7?'6 → 7':'7'),i===7);tile(i===8?'Network · waiting':'Cache ↔ RAM',true);tile(i===11?'Pixels ready':'Display',i===11)}
 foot.textContent=['Tap the browser icon','Touchpad event','Launch request','Main thread starts','Next instruction + local values','Ready · waiting for a turn','Browser runs','Load → add → store','Browser blocked','Save browser → restore music','Reply received','Draw page','Ready to read'][i]
 }
 status.textContent='Conceptual cutaway · '+row[0]
 }}
}
