import {bindCamera} from "./motion.js";import {effects} from "./effects.js";
// Dependency-free 3D projection engine. World-space geometry is animated, projected
// into a real perspective camera, depth-sorted, and hit-tested. No flat image swaps.
const C={metal:"#526c7e",dark:"#152c3a",teal:"#2a7e82",cyan:"#60dddd",green:"#468773",gold:"#b38d4d",purple:"#7968b0",blue:"#306ba2",black:"#0c1720",white:"#9ebdca"};
const mix=(a,b,t)=>a+(b-a)*t;
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const mult=(a,k)=>a.map(v=>v*k);
const len=a=>Math.hypot(...a);
const hex=(s)=>{let n=parseInt(s.replace("#",""),16);return [(n>>16)&255,(n>>8)&255,n&255]};
const rgb=(c,k=1)=>'rgb('+hex(c).map(v=>Math.min(255,Math.round(v*k+8))).join(',')+')';
const faces=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]];
const shades=[.73,1.15,.8,1.25,.58,.92];
const part=(name,id,pos,spread=[0,0,0],color=C.teal)=>({name,id,pos,spread,color,shapes:[],label:true});
function box(p,x,y,z,w,h,d,color=C.metal,edge="#7eabb7",glow=false){p.shapes.push({kind:"box",at:[x,y,z],size:[w,h,d],color,edge,glow});return p}
function line(p,a,b,color="#61c9d1",width=1){p.shapes.push({kind:"line",a,b,color,width});return p}
function disc(p,x,y,z,r,h,color=C.dark,edge=C.cyan,n=20){p.shapes.push({kind:"disc",at:[x,y,z],r,h,color,edge,n});return p}
function chip(p,x,y,z,w,d,color=C.black){box(p,x,y,z,w,.13,d,color,"#81c1ca");box(p,x,y+.1,z,w*.72,.04,d*.7,"#304756","#88dadc");for(let i=0;i<5;i++){let u=(i-2)*w/5;box(p,x+u,y-.04,z-d/2-.06,w/10,.04,.13,C.gold,"#f2bd80");box(p,x+u,y-.04,z+d/2+.06,w/10,.04,.13,C.gold,"#f2bd80")}}
function board(p,x,y,z,w,d){box(p,x,y,z,w,.12,d,"#15504c","#71b9a9");for(let i=0;i<7;i++){let oz=z-d/2+d*(i+.7)/7;line(p,[x-w/2+.25,y+.07,oz],[x+w/2-.25,y+.07,oz],"#699f76",.65);line(p,[x-w/2+w*(i+.5)/7,y+.075,z-d/2+.2],[x-w/2+w*(i+.5)/7,y+.075,z+d/2-.2],"#567d68",.65)}}
function fan(p,x,y,z,r){disc(p,x,y,z,r,.18,"#182631","#598b99");disc(p,x,y+.14,z,r*.22,.08,C.metal,C.cyan);for(let i=0;i<8;i++){const a=i*Math.PI/4;const px=x+Math.cos(a)*r*.57,pz=z+Math.sin(a)*r*.57;line(p,[x,y+.18,z],[px,y+.18,pz],"#78b1c0",4);line(p,[px,y+.18,pz],[x+Math.cos(a+.25)*r*.84,y+.18,z+Math.sin(a+.25)*r*.84],"#78b1c0",3)}}
function keyboard(p,w,d){box(p,0,0,0,w,.16,d,"#3f5967","#86a9b6");for(let i=0;i<5;i++){for(let j=0;j<12;j++){box(p,-w*.44+j*w*.08,.12,-d*.36+i*d*.18,w*.065,.08,d*.13,"#182833","#658698");}}box(p,0,.13,d*.48,w*.32,.1,d*.13,"#142530","#6f99a6")}
function ram(p,w=2.8,d=.85){board(p,0,0,0,w,d);for(let i=0;i<5;i++)chip(p,-w*.37+i*w*.185,.15,0,w*.12,d*.55);for(let i=0;i<18;i++)box(p,-w*.46+i*w*.052,-.04,d*.46,.045,.06,.16,C.gold,"#dbb56b")}
function ssd(p,w=2.5,d=.86){board(p,0,0,0,w,d);chip(p,-w*.28,.14,0,w*.24,d*.6);chip(p,w*.14,.14,0,w*.43,d*.65);for(let i=0;i<7;i++)box(p,w*.48,.02,-d*.35+i*d*.1,.1,.03,.05,C.gold,"#d7a64c")}
function battery(p,w=3.4,d=1.15){box(p,0,0,0,w,.26,d,"#24313a","#70919f");for(let i=0;i<4;i++)box(p,-w*.36+i*w*.24,.16,0,w*.22,.11,d*.86,"#425b64","#7fa7a9")}
function cpu(p,w=1.75,d=w){box(p,0,0,0,w,.16,d,"#386f63","#7dccb3");box(p,0,.14,0,w*.83,.19,d*.83,"#607b88","#c0d5dd");box(p,0,.255,0,w*.68,.04,d*.68,"#8299a3","#ceeeee");for(let i=0;i<8;i++)box(p,-w*.42+i*w*.12,-.13,-d*.42,.09,.09,.12,C.gold,"#dec68a")}
function gpu(p,w=3.5,d=1.7){board(p,0,0,0,w,d);box(p,0,.2,0,w*.94,.36,d*.91,"#223947","#6a9bab");for(let i=0;i<2;i++)fan(p,(-.24+i*.48)*w,.44,0,d*.38);box(p,-w*.5,.1,0,.12,.5,d,"#7a95a0","#a4d6dd");for(let i=0;i<9;i++)box(p,-w*.26+i*w*.065,-.08,d*.48,.12,.04,.13,C.gold,"#d5b168")}
function motherboard(p,w=7,d=4.2){board(p,0,0,0,w,d);for(let i=0;i<6;i++){chip(p,-w*.36+i*w*.115,.19,-d*.34,w*.065,d*.13)}for(let i=0;i<4;i++)box(p,w*.19+i*w*.05,.19,d*.15,w*.035,.2,d*.6,"#202d38","#71a5b2");for(let i=0;i<3;i++)box(p,-w*.42,.19,-d*.24+i*d*.21,w*.11,.2,d*.11,"#607983","#8fb3bd")}
function slab(p,w=2.5,h=.6,d=1.7){box(p,0,0,0,w,h,d,"#233f59","#659ab8");box(p,0,h/2+.03,0,w*.83,.07,d*.78,"#235b73","#69d4e4");for(let i=0;i<5;i++)line(p,[-w*.32+i*w*.16,h/2+.08,-d*.28],[-w*.32+i*w*.16,h/2+.08,d*.28],"#7beaf0",.9)}
function server(p){for(let i=0;i<3;i++){box(p,0,i*.42-.42,0,1.7,.36,1.2,"#254456","#78c1d7");box(p,0,i*.42-.42,.52,1.45,.16,.06,"#101f32","#45738d");for(let j=0;j<3;j++)box(p,.39+j*.13,i*.42-.4,.57,.07,.07,.04,"#65e8d0","#8fffe7",true)}}
const knownIDs={"Documents":null,"Frontend":"frontend","Backend":"backend","Database":"database","Server":"backend","Embeddings":"embeddings","Vector store":"vector-database","Vector space":"embeddings","CPU":"cpu","Source code":"programming-languages","Router":"internet","DNS servers":"dns","Host":"deployment","Runtime":"programming-languages"};
export function makeModel(lesson){
 let parts=[],links=[],fit=1,mode=lesson.model;
 const push=(p)=>{parts.push(p);return p};
 if(mode==="laptop"){
   fit=13.3;let p=push(part("Laptop chassis",null,[0,-1.25,0]));p.label=false;box(p,0,0,0,8.8,.48,5.6,"#445e70","#9dc8db");box(p,0,.29,0,8.5,.1,5.3,"#152b37","#79a3b4");for(const x of [-3.35,3.35])box(p,x,.94,-2.64,1.06,.31,.35,"#364353","#a2b8c9")
   p=push(part("Display",null,[0,-.23,-2.73],[0,.25,-1.15]));box(p,0,2.87,0,8.76,5.74,.16,"#182533","#8b9fb5");box(p,0,2.87,.1,8.68,5.64,.05,"#080e16","#172334");box(p,0,2.94,.15,8.4,5.25,.04,"#061625","#37506a");p.label=false;
   p=push(part("Motherboard","motherboard",[0,-.87,.05],[0,.8,0]));motherboard(p,8,4.7);
   p=push(part("CPU","cpu",[-1.0,-.68,-1.15],[-3.0,2.0,-.5]));cpu(p,1.55);
   p=push(part("GPU","gpu",[1.55,-.61,-1.24],[3.0,2.2,-.8]));gpu(p,2.75,1.28);
   p=push(part("RAM","ram",[-2.65,-.66,.53],[-.65,1.4,.1]));ram(p,2.25,.78);
   p=push(part("SSD","ssd",[2.4,-.66,.65],[1.0,1.75,.32]));ssd(p,2.0,.7);
   p=push(part("Battery","battery",[.2,-.65,1.74],[0,1.15,1.05]));battery(p,4.7,.8);
   p=push(part("Cooling","cooling",[-3.19,-.65,-1.55],[-.5,2.8,-.1]));fan(p,0,.08,0,.68);line(p,[0,.21,0],[1.45,.21,0],"#c29b6b",4);
   p=push(part("Keyboard","keyboard",[0,-.3,.08],[0,4.2,-1.9]));keyboard(p,8.25,3.15);p.shapes.forEach(k=>k.at[2]-=.85);p.shapes[0].at[2]=0;p.shapes[0].size=[8.72,.32,5.5];p.shapes.slice(1).forEach(k=>k.at[1]+=.12);box(p,0,.185,1.57,2.82,.035,1.38,"#334e61","#a4d1e0");
   p=push(part("Power",null,[3.78,-.03,-2.42],[0,4.2,-1.9]));disc(p,0,.1,0,.28,.16,C.cyan,"#dcffff");p.power=true;
   p=push(part("EC",null,[-2.8,-.68,1.4],[-1.6,1.9,1.1]));chip(p,0,0,0,.82,.6)
   p=push(part("Power manager",null,[2.9,-.68,1.4],[1.5,1.8,1.1]));chip(p,0,0,0,1,.7)
 } else if(mode==="motherboard"){
   fit=10.1;let p=push(part("Board",null,[0,-1,0]));motherboard(p,8.1,5);p.label=false;
   p=push(part("CPU","cpu",[-1,-.62,-.8],[0,2.0,0]));cpu(p,2.2);
   p=push(part("GPU","gpu",[0,-.58,1.6],[0,1.1,.75]));gpu(p,4.5,1.65);
   p=push(part("RAM","ram",[2.4,-.63,-.8],[1,1.45,-.2]));ram(p,2.55,1.15);
   p=push(part("SSD","ssd",[2.5,-.6,1.75],[1.5,1,.5]));ssd(p,2.1,1);
   p=push(part("Cooling","cooling",[-3,-.55,-1.6],[-.6,2.6,-.3]));fan(p,0,.08,0,.87);
 } else if(mode==="cpu"){
   fit=9.5;let p=push(part("CPU substrate",null,[0,-1.3,0]));cpu(p,4.4,4.4);p.shapes=p.shapes.filter(s=>s.at?.[1]<.13);p.label=false;
   p=push(part("Heat spreader",null,[0,-.62,0],[0,3.8,-2.0]));box(p,0,0,0,4.05,.3,4.05,"#758c99","#d1e5ee");
   p=push(part("CPU cores","cpu-cores",[-1.15,-.95,-1.1],[-1.05,1.45,-.65]));board(p,0,0,0,2.1,2.1);for(let i=0;i<2;i++)for(let j=0;j<2;j++)box(p,(i-.5)*.92,.18,(j-.5)*.92,.8,.25,.8,C.blue,C.cyan);
   p=push(part("ALU","alu",[1.2,-.95,-1.1],[.75,1.0,-.55]));slab(p,1.85,.24,1.8);
   p=push(part("Registers","registers",[-1.15,-.95,1.2],[-.7,1.0,.75]));for(let i=0;i<4;i++)box(p,(i-1.5)*.48,.18,0,.36,.3,1.5,C.teal,C.cyan);
   p=push(part("Cache","cache",[1.15,-.95,1.2],[.95,.75,.7]));for(let i=0;i<3;i++)box(p,0,i*.15,0,1.68,.11,1.65,"#6f65ae","#bcaef5");
   p=push(part("Transistor","transistor",[0,-.8,0],[0,2.45,1.9]));box(p,0,0,0,.65,.15,.65,C.purple,"#cdc7ff");
 } else if(mode==="gpu"){
   fit=8;let p=push(part("Graphics board",null,[0,-1,0]));board(p,0,0,0,6.4,3.5);p.label=false;
   p=push(part("GPU compute units",null,[0,-.68,.1],[0,1.5,0]));board(p,0,0,0,2.5,2);for(let i=0;i<5;i++)for(let j=0;j<4;j++)box(p,(i-2)*.43,.15,(j-1.5)*.43,.36,.18,.36,C.blue,C.cyan);
   p=push(part("Graphics memory","ram",[2.15,-.68,0],[1.2,.8,.25]));for(let i=0;i<3;i++)chip(p,0,.12,(i-1)*.7,1.08,.54);
   p=push(part("Transistors","transistor",[-2.3,-.7,0],[-.7,.8,.5]));chip(p,0,.12,0,1.25,1.25);
   p=push(part("Cooler", "cooling",[0,-.32,0],[0,2.8,0]));box(p,0,0,0,6.25,.28,3.3,"#263e49","#86b5c4");for(let i=0;i<3;i++)fan(p,(i-1)*1.95,.2,0,.82);
 } else if(mode==="keyboard"){
   fit=8;let p=push(part("Keyboard base",null,[0,-1,0]));box(p,0,0,0,6.7,.28,3.6,C.metal,"#88afba");p.label=false;
   p=push(part("Scan matrix",null,[0,-.65,0],[0,.8,0]));board(p,0,0,0,6.2,3.15);
   p=push(part("Key switches",null,[0,-.48,0],[0,1.6,.15]));for(let i=0;i<5;i++)for(let j=0;j<11;j++)box(p,(j-5)*.52,0,(i-2)*.52,.18,.29,.18,C.gold,"#ecc881");
   p=push(part("Keycaps",null,[0,-.3,0],[0,2.7,0]));keyboard(p,6.3,3.3);
 } else if(mode==="ram"||mode==="ssd"){
   fit=7.5;let p=push(part(mode==="ram"?"RAM module":"SSD module",null,[0,-.7,0]));mode==="ram"?ram(p,5.8,1.85):ssd(p,5.8,2.0);p.label=false;
   p=push(part("Memory chip","transistor",[0,-.36,0],[0,1.85,0]));chip(p,0,.1,0,2.4,1.6);for(let i=0;i<5;i++)for(let j=0;j<3;j++)box(p,(i-2)*.35,.29,(j-1)*.35,.26,.12,.26,C.blue,C.cyan);
   p=push(part("Data bits","binary",[2,-.35,0],[.9,.85,1.5]));for(let i=0;i<4;i++)box(p,(i-1.5)*.3,.1,0,.2,.35,.48,i%2?C.cyan:C.dark,"#69a5ae");
   if(mode==="ram"){p=push(part("Cache","cache",[-1.8,-.35,0],[-1,.85,1.4]));for(let i=0;i<3;i++)box(p,0,i*.16,0,1.8,.12,1.2,C.purple,"#bba8f8")}
 } else if(mode==="battery"){
   fit=7;let p=push(part("Battery pack",null,[0,-.7,0]));battery(p,5.7,2.6);p.label=false;
   for(let i=0;i<4;i++){p=push(part("Battery cell "+(i+1),null,[(i-1.5)*1.32,-.38,0],[(i-1.5)*.45,1.2,0]));box(p,0,0,0,1.12,.3,2.28,"#73908b","#b5c8ba");box(p,0,.19,0,.84,.06,2.0,"#365d55","#83bdad")}
   p=push(part("Power connection","motherboard",[0,-.35,1.55],[0,.9,1.25]));box(p,0,0,0,2,.35,.5,C.gold,"#efc88e");
 } else if(mode==="cooling"){
   fit=7;let p=push(part("Processor","cpu",[0,-1.05,0]));cpu(p,2.8);
   p=push(part("Graphics processor","gpu",[2,-.95,0],[.5,.0,1.5]));chip(p,0,.05,0,1.8,1.8,C.blue);
   p=push(part("Heat sink",null,[0,-.55,0],[0,1.2,0]));box(p,0,0,0,3.1,.24,2.7,"#a3784c","#efbd70");for(let i=0;i<9;i++)box(p,(i-4)*.31,.45,0,.12,.7,2.6,"#7696a4","#a9d3de");
   p=push(part("Fan",null,[0,.35,0],[0,2.2,0]));fan(p,0,.04,0,1.35);
 } else if(mode==="cores"){
   fit=7;let p=push(part("Core die",null,[0,-1,0]));board(p,0,0,0,4.6,4.6);p.label=false;
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){p=push(part("Core "+(i*2+j+1),"alu",[(i-.5)*2.2,-.75,(j-.5)*2.2],[(i-.5)*1.8,1.2,(j-.5)*1.8]));slab(p,1.8,.42,1.8)}
   p=push(part("Shared cache","cache",[0,-.62,0],[0,2.4,0]));box(p,0,0,0,1.3,.3,1.3,C.purple,"#c5b9ff");
   p=push(part("Registers","registers",[0,-.65,2],[0,1.2,1.0]));for(let i=0;i<4;i++)box(p,(i-1.5)*.3,.1,0,.24,.27,.7,C.teal,C.cyan);
 } else if(mode==="transistor"){
   fit=6.6;let p=push(part("Substrate",null,[0,-1.1,0]));box(p,0,0,0,5.2,.74,3.9,"#685d9f","#b7a6fb");p.label=false;
   p=push(part("Source",null,[-1.6,-.6,0],[-.6,.5,0]));box(p,0,0,0,1.25,.4,2.6,C.teal,"#84f2e5");
   p=push(part("Drain",null,[1.6,-.6,0],[.6,.5,0]));box(p,0,0,0,1.25,.4,2.6,C.teal,"#84f2e5");
   p=push(part("Channel",null,[0,-.62,0],[0,.7,0]));box(p,0,0,0,1.9,.15,2.6,"#7fa96e","#e3f6b0");
   p=push(part("Gate",null,[0,-.25,0],[0,2.0,0]));box(p,0,0,0,1.45,.3,2.95,C.gold,"#ffe0a5");
 } else if(["alu","registers","cache","logic","binary"].includes(mode)){
   fit=7.2;let p=push(part("Circuit platform",null,[0,-.9,0]));board(p,0,0,0,5.8,3.8);p.label=false;
   if(mode==="binary"){for(let i=0;i<4;i++){p=push(part("Bit "+(i===0?"3":3-i),null,[(i-1.5)*1.3,-.5,0],[(i-1.5)*.4,1.2,0]));box(p,0,0,0,1,.75,1.3,i%2?C.cyan:C.dark,"#9ce2e5",i%2===1);p.bit=i}}
   else if(mode==="logic"){p=push(part("Input A","binary",[-1.8,-.45,-.7],[-.4,1.1,-.3]));box(p,0,0,0,.9,.6,.9,C.teal,C.cyan);p=push(part("Input B","binary",[-1.8,-.45,.7],[-.4,1.1,.3]));box(p,0,0,0,.9,.6,.9,C.teal,C.cyan);p=push(part("AND gate","transistor",[0,-.45,0],[0,1.2,0]));slab(p,1.4,.6,1.65);p=push(part("Output","binary",[1.9,-.45,0],[.4,1.1,0]));box(p,0,0,0,.9,.6,.9,C.gold,"#ffe0a5");links=[[1,3],[2,3],[3,4]]}
   else {const count=mode==="cache"?3:4;for(let i=0;i<count;i++){p=push(part(mode==="cache"?"Cache level "+(i+1):mode==="registers"?"Register "+(i+1):["Input A","Input B","ALU logic","Result"][i],mode==="alu"?(i===2?"logic-gates":"registers"):null,[(i-(count-1)/2)*1.45,-.45,0],[(i-(count-1)/2)*.25,1.25,0]));slab(p,1.15,.45,1.5);if(i)links.push([i,i+1])}}
 } else if(mode==="neural"){
   fit=9.2;let positions=[[-3,-.1,0],[-1.1,.95,-1.35],[-1.1,.95,0],[-1.1,.95,1.35],[1.1,.95,-1.35],[1.1,.95,0],[1.1,.95,1.35],[3,-.1,0]];
   positions.forEach((pos,i)=>{let p=push(part(i===0?"Input":i===7?"Output":i<4?"Hidden layer 1":"Hidden layer 2",null,pos,[0,.6,0]));disc(p,0,0,0,.46,.45,i===0?C.green:i===7?C.gold:C.purple,"#b3d2fa",16);p.label=i===0||i===2||i===5||i===7;});
   for(let j=1;j<=3;j++){links.push([0,j]);for(let k=4;k<=6;k++)links.push([j,k])}for(let k=4;k<=6;k++)links.push([k,7])
 } else if(mode==="vectors"){
   fit=8.5;let p=push(part("Vector space",null,[0,-.8,0]));p.label=false;for(let i=-3;i<=3;i++){line(p,[-3,0,i],[3,0,i],"#395b73",1);line(p,[i,0,-3],[i,0,3],"#395b73",1)}line(p,[0,0,0],[0,3.4,0],"#95c9df",2);
   [[-1.7,-.1,-1.3],[-1.2,.2,-1.0],[-1.6,.7,-.65],[1.7,.1,1.3],[1.25,.65,1.0],[2.15,.5,.75],[-.6,1.9,1.2]].forEach((pos,i)=>{p=push(part(i===6?"Query vector":i===0?"Cluster A":i===3?"Cluster B":"",i===6?"embeddings":null,pos,[0,.5,0]));disc(p,0,0,0,.2,.2,i===6?C.gold:i<3?C.cyan:C.purple,i===6?"#ffe5a0":"#94eff7",12);p.label=!!p.name});
   links=[[7,3],[7,2],[7,1]]
 } else if(mode==="git"){
   fit=9.4;let coords=[[-3,0,0],[-1,0,0],[.1,1.5,-.6],[1.6,1.5,-.6],[3,0,0]];
   coords.forEach((pos,i)=>{let p=push(part(["Initial commit","Main commit","Feature commit","Feature update","Merge commit"][i],null,pos,[0,.5,0]));disc(p,0,0,0,.43,.33,i===2||i===3?C.purple:C.teal,"#91e9de");});
   links=[[0,1],[1,2],[2,3],[3,4],[1,4]]
 } else if(mode==="containers"){
   fit=9.5;let p=push(part("Host machine",null,[0,-.9,0]));box(p,0,0,0,6.5,.6,3.8,C.dark,"#6fa5b9");box(p,0,.36,0,6.3,.14,3.6,C.blue,"#87d0ee");
   for(let i=0;i<3;i++){p=push(part("Container "+(i+1),i===1?"backend":null,[(i-1)*2.05,-.05,0],[(i-1)*.5,1.1,0]));box(p,0,0,0,1.75,1.08,2.0,["#2d6377","#526a9a","#355c66"][i],"#9bdeec");for(let j=0;j<5;j++)line(p,[-.7+j*.33,.55,-.8],[-.7+j*.33,.55,.8],"#72b5c7",1.1)}
   p=push(part("Image registry","deployment",[0,.3,-2.75],[0,1.0,-.5]));server(p)
 } else {
   const steps=lesson.steps||[];fit=steps.length>5?12:steps.length===5?11:9.6;
   steps.forEach((s,i)=>{const cols=steps.length>8?5:4,row=Math.floor(i/cols),col=row%2?cols-1-i%cols:i%cols;const pos=steps.length>5?[(col-(cols-1)/2)*2.35,1.65-row*1.85,(row-1)*1.85]:[(i-(steps.length-1)/2)*2.25,-.05,i%2?.45:-.35];let p=push(part(s.name,knownIDs[s.name]&&knownIDs[s.name]!==lesson.id?knownIDs[s.name]:null,pos,[0,.45,0]));
     if(lesson.id==='rag'&&[2,8,9,11,12].includes(i)){
       const n=i===2?4:i===8?2:1;for(let j=0;j<n;j++){box(p,0,j*.21,0,1.6,.13,1.1,j%2?"#845898":"#28577e",i===12?"#86fec5":"#9edaff");for(let k=0;k<3;k++)line(p,[-.6,j*.21+.08,-.3+k*.28],[.49,j*.21+.08,-.3+k*.28],"#90ffe7",1.5)}
     }else if(lesson.id==="rag"&&[3,6,7].includes(i)){for(let j=0;j<5;j++){let height=.25+((j*3+i)%5)*.26;box(p,(j-2)*.32,height/2,0,.22,height,.6,j===2?"#db9a43":"#805bb3","#e4baff")}}
     else if(lesson.id==="rag"&&i===4){for(let j=0;j<3;j++)disc(p,0,(j-1)*.36,0,.74,.3,"#166077","#72f1ef")}
     else if(/Documents|Source code|Source$|Plaintext|Initial commit/i.test(s.name)){for(let j=0;j<4;j++){box(p,0,j*.12-.2,0,1.48,.08,1.05,"#4a6681","#a2dae9");for(let k=0;k<4;k++)line(p,[-.52,j*.12-.145,-.35+k*.16],[.48,j*.12-.145,-.35+k*.16],"#89c7e3",.75)}}
     else if(/Embeddings|Vector space|Query vector/i.test(s.name)){for(let j=0;j<4;j++)for(let k=0;k<3;k++){box(p,(j-1.5)*.38,Math.sin(j+k)*.18,(k-1)*.39,.28,.55,.28,C.purple,"#d4bafa",j===2&&k===1)}}
     else if(/Generate|Model|Encrypt|Decrypt/i.test(s.name)){board(p,0,-.16,0,1.58,1.25);for(let j=0;j<3;j++)for(let k=0;k<3;k++)box(p,(j-1)*.43,.1,(k-1)*.36,.31,.31,.28,C.purple,"#bdb5f6")}
     else if(mode==="database"&&i===2||s.name==="Vector store"||s.name==="Database"){for(let j=0;j<3;j++)disc(p,0,(j-1)*.38,0,.75,.30,"#275d6e","#69d9df")}
     else if(/Test|Verify|Validation/i.test(s.name)){slab(p,1.55,.5,1.2);line(p,[-.35,.32,0],[-.1,.32,.23],"#93ffca",3);line(p,[-.1,.32,.23],[.5,.32,-.35],"#93ffca",3)}
     else if((mode==="network"&&i>0&&i<4)||s.name==="Host"||s.name==="Backend"||s.name==="DNS servers"||s.name==="Vector store"||s.name==="Database"||s.name==="Server")server(p);
     else if(i===0||i===steps.length-1){box(p,0,0,0,1.48,.2,1.24,C.dark,"#7eaec4");box(p,0,.68,-.52,1.45,1.2,.16,"#354b64","#85c6da");box(p,0,.68,-.42,1.26,.94,.04,"#16556d","#4ccae5")}
     else slab(p,1.55,.65,1.35);
     if(i&&!(lesson.id==="rag"&&i===5))links.push([i-1,i]);if(lesson.id==="rag"&&i===7)links.push([4,7])
   });
 }
 return{parts,links,fit,mode};
}
export class Scene{
 constructor(canvas,labels,{onSelect=()=>{},onChange=()=>{}}={}){
  this.canvas=canvas;this.ctx=canvas.getContext("2d");if(!this.ctx){canvas.parentElement.insertAdjacentHTML("beforeend","<p style='padding:120px 30px'>Graphics unavailable. Use the step controls and component guide below.</p>");}this.labels=labels;this.onSelect=onSelect;this.onChange=onChange;this.yaw=-.48;this.pitch=.58;this.zoom=1;this.explode=1;this.expTarget=1;this.orbit=false;this.focus=false;this.stage=0;this.speed=1;this.networkError=false;this.sceneAlpha=1;this.hit=[];this.model=null;this.tags=[];this.reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(canvas);this.resize();
  this.visible=true;this.observer=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting});this.observer.observe(canvas);bindCamera(this);this.last=performance.now();this.frame=requestAnimationFrame(t=>this.tick(t));
 }
 resize(){
  const {width,height}=this.canvas.getBoundingClientRect()
  this.w=width;this.h=height
  if(width<=2||height<=2)return
  this.ratio=Math.min(innerWidth<720?1.35:1.7,window.devicePixelRatio||1)
  // Assigning even the same dimensions clears the canvas.
  const w=Math.round(width*this.ratio),h=Math.round(height*this.ratio)
  if(this.canvas.width!==w)this.canvas.width=w
  if(this.canvas.height!==h)this.canvas.height=h
 }
 setModel(model){this.strength=0;this.blocked=false;this.home();this.zoom=this.reduced?1:.77;this.view="Solid";this.model=model;this.stage=0;this.expTarget=1;this.explode=this.reduced?1:.05;this.yaw=model.mode==="laptop"?-.33:-.48;this.pitch=model.mode==="laptop"?.39:.58;this.sceneAlpha=this.reduced?1:.15;this.orbit=false;this.focus=false;this.labels.replaceChildren();this.tags=model.parts.map(p=>{if(!p.label)return null;const el=document.createElement("button");el.className="component-tag";el.textContent=p.name;el.title=p.id?"Explore "+p.name:"Inspect "+p.name;el.addEventListener("click",()=>this.onSelect(p));this.labels.append(el);return el})}
 setZoom(z){this.aim=Math.max(.52,Math.min(2.6,z))}
 toggleExplosion(){this.expTarget=this.expTarget?0:1;return!!this.expTarget}
 reset(){this.home();this.zoom=1;this.yaw=this.model.mode==="laptop"?-.33:-.48;this.pitch=this.model.mode==="laptop"?.39:.58;this.orbit=false;this.expTarget=1;this.focus=false}
 tick(t){let dt=Math.min(.04,(t-this.last)/1000);this.last=t;if(!document.hidden&&!document.querySelector("#gate")?.open)this.step?.(dt);if(this.model&&this.w>2&&this.h>2&&!document.hidden&&this.canvas.offsetWidth&&!document.querySelector("#gate")?.open&&this.visible!==false){this.motion(dt);if(this.orbit)this.yaw+=dt*.28;this.explode=this.reduced?this.expTarget:mix(this.explode,this.expTarget,Math.min(1,dt*7));this.sceneAlpha=this.reduced?1:mix(this.sceneAlpha,1,dt*9);if(this.ctx)this.render(t)}this.frame=requestAnimationFrame(t=>this.tick(t))}
 project(v){let [x,y,z]=v.map((n,i)=>n-this.center[i]);let a=x*Math.cos(this.yaw)-z*Math.sin(this.yaw),b=x*Math.sin(this.yaw)+z*Math.cos(this.yaw);let yy=y*Math.cos(this.pitch)-b*Math.sin(this.pitch),zz=y*Math.sin(this.pitch)+b*Math.cos(this.pitch);const k=(this.scale||1)*18/(18-zz);return{x:this.w/2+a*k,y:this.h*(this.model?.mode==="laptop"?.644-.052*this.explode:.515)-yy*k,z:zz,k}}
 drawLine(a,b,color,width=1,alpha=1){const ctx=this.ctx;ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.globalAlpha=1}
 render(t){const ctx=this.ctx;const w=this.w,h=this.h,m=this.model;ctx.setTransform(this.ratio,0,0,this.ratio,0,0);ctx.clearRect(0,0,w,h);this.scale=(m.mode==="laptop"&&this.view==="Solid"?1.06-.08*this.explode:1)*Math.min(w*.83/m.fit,h*.65/(m.fit*.66))*this.zoom;this.hit=[];
  // Projected floor grid and calibration rings create a shared spatial reference.
  const floor=-1.66;for(let i=-6;i<=6;i++){this.drawLine(this.project([i,floor,-5]),this.project([i,floor,5]),"#2b5b77",.6,.28);this.drawLine(this.project([-6,floor,i*.8]),this.project([6,floor,i*.8]),"#2b5b77",.6,.28);}
  for(let rad of [2.3,3.5,5.1]){let prev;for(let i=0;i<=90;i++){let ang=i*Math.PI*2/90,q=this.project([Math.cos(ang)*rad,floor,Math.sin(ang)*rad]);if(prev)this.drawLine(prev,q,"#4aabc1",rad===3.5?1.1:.65,rad===3.5?.6:.25);prev=q}}
  let positions=m.parts.map(p=>add(add(p.pos,mult(p.spread,this.explode)),[0,p.power&&this.pressed?-.23:this.reduced?0:.05*Math.sin(t*.0015),0])),draws=[];
  if(!this.noEdges)for(const [i,j] of m.links)this.drawLine(this.project(positions[i]),this.project(positions[j]),"#58cddd",1.5,.56);
  for(let i=0;i<m.parts.length;i++){const p=m.parts[i],pos=positions[i];if(m.mode==="laptop"&&this.explode<.08&&this.view==="Solid"&&i>1&&!p.power&&p.name!=="Keyboard")continue;
 for(let s of p.shapes){
 if(this.view==="Section"){
 const z=pos[2]+(s.at?.[2]??0)
 if(s.kind==="box"){const end=Math.min(z+s.size[2]/2,this.cut),start=z-s.size[2]/2;if(end<=start)continue;s={...s,at:[s.at[0],s.at[1],(end+start)/2-pos[2]],size:[s.size[0],s.size[1],end-start]}}
 else if(z>this.cut)continue
 }
 if(s.kind==="box"){let [x,y,z]=add(pos,s.at),[a,b,d]=s.size.map(n=>n/2);let verts=[[x-a,y-b,z-d],[x+a,y-b,z-d],[x+a,y-b,z+d],[x-a,y-b,z+d],[x-a,y+b,z-d],[x+a,y+b,z-d],[x+a,y+b,z+d],[x-a,y+b,z+d]].map(v=>this.project(v));
       faces.forEach((f,k)=>{const vs=f.map(j=>verts[j]);draws.push({kind:"face",pts:vs,depth:vs.reduce((a,b)=>a+b.z,0)/4+(p.name==="Keyboard"||p.name==="Keycaps"?(s.at[1]>0?7:4):p.power?11:0),owner:i,fill:rgb(s.color,shades[k]),edge:s.edge,glow:s.glow,alpha:(p.name==="Keyboard"&&m.mode==="laptop"||p.name==="Heat spreader"&&m.mode==="cpu")?1-this.explode*.48:1})});
     }else if(s.kind==="disc"){const at=add(pos,s.at);let low=[],high=[];for(let k=0;k<s.n;k++){let a=k*2*Math.PI/s.n;low.push(this.project(add(at,[Math.cos(a)*s.r,-s.h/2,Math.sin(a)*s.r])));high.push(this.project(add(at,[Math.cos(a)*s.r,s.h/2,Math.sin(a)*s.r])))}let d=high.reduce((a,b)=>a+b.z,0)/s.n;draws.push({kind:"face",owner:i,pts:high,depth:d,fill:rgb(s.color,1.25),edge:s.edge});for(let k=0;k<s.n;k++){let vs=[low[k],low[(k+1)%s.n],high[(k+1)%s.n],high[k]];draws.push({kind:"face",pts:vs,owner:i,depth:vs.reduce((a,b)=>a+b.z,0)/4,fill:rgb(s.color,.8+Math.sin(k*2*Math.PI/s.n)*.18),edge:s.edge})}}
     else{let a=this.project(add(pos,s.a)),b=this.project(add(pos,s.b));draws.push({kind:"line",a,b,depth:(a.z+b.z)/2+.02,color:s.color,width:s.width})}}
  }
  draws.sort((a,b)=>a.depth-b.depth);
  for(let d of draws){if(d.kind==="line"){this.drawLine(d.a,d.b,d.color,d.width,.9);continue}ctx.globalAlpha=this.sceneAlpha*(this.active!=null&&this.active!==d.owner?.65:1)*(this.view==="X-ray"?.065:this.view==="Glass"?.23:(d.alpha??1));ctx.beginPath();ctx.moveTo(d.pts[0].x,d.pts[0].y);for(let p of d.pts.slice(1))ctx.lineTo(p.x,p.y);ctx.closePath();ctx.fillStyle=d.fill;ctx.fill();ctx.strokeStyle=this.fault===d.owner?"#ff8568":this.active===d.owner?"#ffd978":this.lit?.includes(d.owner)?"#eeb759":d.edge;ctx.lineWidth=.55;ctx.globalAlpha=.54*this.sceneAlpha*(d.alpha??1);ctx.stroke();if(d.glow){ctx.globalAlpha=.8;ctx.strokeStyle="#b0fff1";ctx.shadowBlur=10;ctx.shadowColor="#62f3e4";ctx.stroke();ctx.shadowBlur=0}ctx.globalAlpha=1}
  effects(this,positions,t);let labels=[];
  for(let i=0;i<m.parts.length;i++){const p=m.parts[i],pos=positions[i];const center=this.project(pos);if((this.view!=="Section"||pos[2]<=this.cut)&&(this.explode>.3||p.power||p.name==="Keyboard"||this.view!=="Solid"||m.mode!=="laptop"))this.hit.push({x:center.x,y:center.y,r:Math.max(14,Math.min(32,this.scale*.56)),p,z:center.z});const tag=this.tags[i];if(!tag||this.labels.hidden)continue;let q=this.project(add(pos,[0,p.name==="Keyboard"? .48:.65,0]));const visible=(this.view!=="Solid"||p.power||this.active===i||this.explode>.35||m.links.length>0||m.mode==="binary"||i===0)&&!(this.view==="Section"&&pos[2]>this.cut);tag.classList.toggle("selected",this.active===i);if(p.power&&tag.textContent!=="⏻ Power")tag.textContent="⏻ Power";tag.style.display=(visible&&!(w<550&&m.parts.length>8&&m.mode==="flow"&&i!==this.active&&Math.abs(i-(this.active??0))>1))?"flex":"none";if(tag.style.display==="none")continue;const half=Math.max(34,tag.offsetWidth/2+3);let x=Math.max(half,Math.min(w-half,q.x)),y=Math.max(84,Math.min(h-60,q.y-13));for(let k=0;k<22;k++){const yy=y+Math.ceil(k/2)*(k%2?26:-26);if(yy>=80&&yy<h-68&&!labels.some(p=>Math.abs(x-p.x)<half+p.half&&Math.abs(yy-p.y)<25)){y=yy;break}};labels.push({x,y,half});tag.style.left=x+"px";tag.style.top=y+"px";if(!this.noEdges&&Math.hypot(x-q.x,y-q.y)>8)this.drawLine(center,{x,y:y+7},"#74bfcf",.7,.7);}
  this.hit.sort((a,b)=>b.z-a.z);

 }
}
