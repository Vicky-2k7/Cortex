export function compute(id,x){
 switch(id){
 case 'linear-regression':return [2*x+10,'Estimated price in thousands','2 × '+x+' + 10. This invented line adds two thousand per unit of area.',220]
 case 'logistic-regression':return [100/(1+Math.exp(3-x)),'Positive class score (%)','A smooth curve turns the input minus 3 into a score. A 50% cutoff starts at 3. A score alone does not prove the prediction.',100]
 case 'decision-trees':return [x>5?35:15,'Predicted minutes',x+' km '+(x>5?'exceeds 5, so follow the far branch.':'is at most 5, so follow the near branch.'),40]
 case 'random-forest':{let a=[x>4?36:16,x>5?30:15,x>7?39:18];return [a.reduce((v,w)=>v+w)/3,'Predicted minutes','Three example trees give '+a.join(', ')+'. Add the three times and divide by three.',40]}
 case 'quantization':return [Math.round(.76*x)/x,'Decoded value','Round 0.76 × '+x+' to '+Math.round(.76*x)+', then divide by '+x+'. Compare with the original 0.76.',1]
 case 'k-nearest-neighbors':{let values=[90,125,85,200,190].slice(0,x);return [values.reduce((a,b)=>a+b)/x,'Estimated price in thousands','Nearest prices first: '+values.join(', ')+'. Their average changes as you admit more distant homes.',200]}
 case 'k-means-clustering':return [Math.abs(x-2)<=Math.abs(x-8)?2:8,'Closest centre','Distances to centres 2 and 8 are '+Math.abs(x-2)+' and '+Math.abs(x-8)+'. Ties go left here. This shows assignment before centres move.',10]
 case 'vector-database':case 'embeddings':return [Math.abs(x-5)<=Math.abs(x-9)?5:9,'Nearest passage position','Distances to passages at 5 and 9 are '+Math.abs(x-5)+' and '+Math.abs(x-9)+'. This toy search uses one coordinate and breaks ties to the left.',10]
 case 'alu':case 'cpu':return [x+3,'Sum','Read '+x+' and 3 → add → store '+(x+3)+'. In binary the result is '+(x+3).toString(2)+'.',18]
 }
}
const specs={'linear-regression':['Area units',1,100,50],'logistic-regression':['Example score before subtracting 3',0,7,3],'decision-trees':['Distance in km',1,10,5],'random-forest':['Distance in km',1,10,5],quantization:['Equal intervals from zero to one',1,50,10],'k-nearest-neighbors':['Neighbours',1,5,3],'k-means-clustering':['Delivery stop position',0,10,6],'vector-database':['Question position',0,10,4],embeddings:['Question position',0,10,4],alu:['First number',0,15,2],cpu:['First number',0,15,2]}
export function bench(l,zone){
 if(!specs[l.id])return
 const [name,min,max,value]=specs[l.id],e=document.createElement('section')
 e.className='bench';zone.append(e);e.innerHTML='<strong>Worked example · illustrative numbers</strong><label>'+name+' <b></b><input type="range" min="'+min+'" max="'+max+'" value="'+value+'"></label><meter min="0"></meter><output></output><p></p>'
 const input=e.querySelector('input'),bar=e.querySelector('meter')
 input.oninput=()=>{const [y,title,help,total]=compute(l.id,+input.value);bar.max=total;bar.value=y;bar.setAttribute('aria-label',title);e.querySelector('b').textContent=input.value;e.querySelector('output').textContent=title+' · '+Number(y.toFixed(3));e.querySelector('p').textContent=help};input.oninput()
}
