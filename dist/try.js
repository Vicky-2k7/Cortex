export function interactive(id,r){
 const settings={
 cpu:[['Cores',1,12,4],['Clock (GHz)',1,5,3],['Work (million cycles)',10,200,90],['Serial share (%)',0,100,30]],
 gpu:[['Parallel lanes',1,32,8],['Pixels',8,256,96]],
 ram:[['Available RAM (GB)',2,16,8],['Open apps (2 GB each)',1,10,3]],
 tcp:[['One-way delay (ms)',10,300,50],['Drop first packet',0,1,0]],
 quantum:[['Rotation (degrees)',0,180,90]],
 ai:[['Light level',0,10,6],['Shape clue',0,10,4]]
 }
 if(!settings[id])return
 r.innerHTML='<h3>Try a simplified model</h3><small>Calculated examples · no device measurements</small>'
 const inputs=settings[id].map(([title,min,max,v])=>{const label=document.createElement('label');label.innerHTML=title+' <b></b><input type="range" min="'+min+'" max="'+max+'" value="'+v+'">';r.append(label);return label.lastChild})
 const bar=document.createElement('meter'),out=document.createElement('output');bar.max=1;r.append(bar,out)
 const go=document.createElement('button');go.className='outline';go.textContent=id==='quantum'?'Measure once':'Send one packet'
 if(['quantum','tcp'].includes(id))r.append(go)
 function update(action){
 const [a,b,c,d]=inputs.map(x=>{x.previousElementSibling.textContent=x.value;return +x.value})
 let v,msg
 if(id==='cpu'){v=d/100+(1-d/100)/a;msg='One core '+(c/b).toFixed(2)+' ms · '+a+' cores '+(c/b*v).toFixed(2)+' ms. Bar shows time remaining relative to one core. Serial work cannot be shared. Assumes perfect splitting and fixed cycles.'}
 if(id==='gpu'){v=Math.ceil(b/a)/b;msg=b+' serial rounds → '+Math.ceil(b/a)+' parallel rounds. Each lane handles one pixel per round. Matrix example: [2, 3] × [4, 1]ᵀ = 8 + 3 = 11. Lanes can multiply independently before adding.'}
 if(id==='ram'){v=2*b/a;msg=2*b+' GB requested / '+a+' GB available. '+(v>1?'Pressure! '+(2*b-a)+' GB over budget. The system may reclaim space, move inactive pages to storage or refuse requests.':'The active work fits. More space alone won’t speed up calculations.')}
 if(id==='quantum'){v=Math.sin(a*Math.PI/360)**2;msg='Chance of 1: '+(v*100).toFixed(1)+'%'+(action?' · Simulated measurement: '+Number(Math.random()<v):'')}
 if(id==='tcp'){v=b?1:.5;msg=action?(b?'First packet lost → wait '+4*a+' ms → retry → acknowledged in '+6*a+' ms.':'Sent → router → receiver → acknowledged in '+2*a+' ms.'):'Set loss to 1 to drop the first packet. We assume a timeout of four one-way delays.'}
 if(id==='ai'){v=1/(1+Math.exp(-(a+b-10)/2));msg='Toy classifier A scores '+Math.round(v*100)+'%, B scores '+Math.round(100/(1+Math.exp(-(2*b-a-5)/2)))+'% for “cat”. Different rules give different scores. These are invented models, not measured accuracy.'}
 bar.value=Math.min(1,v);out.textContent=msg
 }
 go.onclick=()=>update(true);r.oninput=()=>update(false);update(false)
}
