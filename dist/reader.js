let halt=()=>{}
export const silence=()=>halt()
export function reader(host,sets,make,highlight=()=>{},before=()=>{},limit=()=>Infinity){
 silence()
 const synth=window.speechSynthesis
 let token=0,active=false,paused=false,i=0,rows=sets[0][1]
 const mode=make(host,'select');mode.setAttribute('aria-label','Narration mode')
 sets.forEach(([name],n)=>make(mode,'option',name).value=n)
 const status=make(host,'p','Select a passage or press Play.');status.setAttribute('role','status')
 const controls=make(host,'div');controls.className='rail'
 const select=(title,opts)=>{
 const label=make(controls,'label',title+' '),s=make(label,'select')
 opts.forEach(([v,t])=>make(s,'option',t).value=v);return s}
 const rate=select('Speed',[['1','1×'],['0.75','0.75×'],['1.25','1.25×'],['1.5','1.5×']])
 const volume=select('Volume',[[1,'100%'],[.75,'75%'],[.5,'50%'],[.25,'25%']])
 const voice=select('Voice',[['','Device default']])
 const buttons=make(host,'div');buttons.className='rail'
 const transcript=make(host,'details');transcript.open=true
 const list=make(transcript,'div')
 transcript.prepend(document.createElement('summary'));transcript.firstChild.textContent='Transcript'
 mode.hidden=sets.length===1;transcript.open=false
 const mark=()=>Array.from(list.children).forEach((b,k)=>b.setAttribute('aria-current',k===i?'step':'false'))
 function stop(){token++;if(active){synth.cancel();if(synth.paused)synth.resume()}active=paused=false;pause.textContent='Pause';pause.disabled=true}
 function play(){
 before();stop();i=Math.min(i,limit());synth.cancel();synth.resume();highlight(i)
 const run=token,u=new SpeechSynthesisUtterance(rows[i])
 u.lang='en-IN';u.voice=synth.getVoices().find(v=>v.voiceURI===voice.value)||null
 if(u.voice)u.lang=u.voice.lang
 u.volume=+volume.value;u.rate=+rate.value
 active=true;pause.disabled=false;mark()
 status.textContent='Passage '+(i+1)+' of '+rows.length
 u.onend=()=>{if(token!==run)return;active=false;if(i+1<rows.length&&i<limit()){i++;play()}else{stop();status.textContent='Lesson finished.'}}
 u.onerror=()=>{if(token===run){stop();status.textContent='Voice playback unavailable. Use the transcript or choose another voice.'}}
 synth.speak(u)
 }
 function seek(n){const resume=active&&!paused;stop();i=Math.min(limit(),rows.length-1,Math.max(0,n));mark();highlight(i);status.textContent='Passage '+(i+1)+' of '+rows.length;if(resume)play()}
 const btn=(t,f)=>make(buttons,'button',t,f)
 btn('Previous',()=>seek(i-1));btn('Play',play)
 const pause=btn('Pause',()=>{if(paused)synth.resume();else synth.pause();paused=!paused;pause.textContent=paused?'Resume':'Pause';status.textContent=paused?'Paused':'Reading passage '+(i+1)})
 pause.disabled=true
 btn('Stop',()=>{stop();status.textContent='Stopped.'});btn('Restart',()=>{i=0;play()});btn('Next passage',()=>seek(i+1))
 function draw(){list.replaceChildren();rows.forEach((s,k)=>make(list,'button',(k+1)+' · '+s,()=>seek(k)));mark()}
 mode.onchange=()=>{stop();rows=sets[+mode.value][1];i=0;draw();status.textContent='Transcript ready.'}
 draw()
 if(!synth||!window.SpeechSynthesisUtterance){controls.hidden=buttons.hidden=true;const change=mode.onchange;mode.onchange=()=>{change();status.textContent='Speech is unavailable here. Read the transcript below.'};status.textContent='Speech is unavailable here. Read the transcript below.';return}
 function voices(){const old=voice.value;voice.length=1;for(const v of synth.getVoices())if(v.lang.startsWith('en'))make(voice,'option',v.name).value=v.voiceURI;voice.value=old||''}
 voices();synth.addEventListener('voiceschanged',voices)
 for(const field of [voice,rate,volume])field.onchange=()=>{if(active&&!paused)play()}
 halt=()=>{stop();synth.removeEventListener('voiceschanged',voices);halt=()=>{}}
 return {stop}
}
