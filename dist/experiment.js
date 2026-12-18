// One neuron with a nonnegative activation. All gradients use the same pre-update values.
export function predict(x,w,b){return Math.max(0,x*w+b)}
export function train(w,b,rate){
 const batch=[1,2,3],d=batch.map(x=>x*w+b>0?predict(x,w,b)-2*x:0)
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
 return [w-rate*mean(d.map((err,i)=>err*batch[i])),b-rate*mean(d)]
}
export function loss(w,b){return [1,2,3].reduce((s,x)=>s+(predict(x,w,b)-2*x)**2,0)/3}
export function experiment(host,state,make){
 const m=state.model??={w:1,b:0,rate:.1,x:6,epoch:0,history:[loss(1,0)]}
 const block=make(host,'details');block.open=true
 make(block,'summary','Notebook shop · train a neuron')
 make(block,'p','The receipts show 1 notebook for ₹2, 2 for ₹4 and 3 for ₹6. The model remembers two numbers. Weight is the price per book. Bias is a fixed adjustment. Can it discover the price?')
 const row=make(block,'div');row.className='rail'
 const sliders={}
 for(const [k,label,min,max,step] of [['w','Weight',-2,4,.01],['b','Bias',-3,3,.01],['rate','Learning rate',.01,.17,.01],['x','New quantity',1,12,1]]){
 const wrap=make(row,'label',label+' '),out=make(wrap,'strong'),s=make(wrap,'input')
 Object.assign(s,{type:'range',min,max,step,value:m[k]});s.setAttribute('aria-label',label)
 sliders[k]=()=>{s.value=m[k];out.textContent=Number(m[k].toFixed(3))}
 s.oninput=()=>{m[k]=+s.value;if(['w','b'].includes(k)){m.epoch=0;m.history=[loss(m.w,m.b)]}draw()}
 }
 const chain=make(block,'div');chain.className='neuron'
 const desc=make(block,'p'),buttons=make(block,'div');buttons.className='rail'
 const bars=make(block,'div');bars.className='errors';bars.setAttribute('aria-label','Mean squared error by epoch')
 const result=make(block,'output');result.setAttribute('aria-live','polite')
 const explanation=make(block,'p')
 function draw(){
 Object.values(sliders).forEach(f=>f());chain.replaceChildren()
 const raw=m.w*m.x+m.b,y=predict(m.x,m.w,m.b)
 const nodes=[['Input · '+m.x,'A single feature, the number of books, enters this layer. Changing it tests a new order without updating the model.'],['Weighted sum · '+raw.toFixed(2),'Multiply the input by the learned price and add the bias. This is the calculation inside one neuron.'],['ReLU · '+y.toFixed(2),'The activation rule called ReLU keeps positive numbers and changes negative ones to zero. Multiple layers can combine these bends into complex shapes.'],['Quote · ₹'+y.toFixed(2),'Forward propagation carries a value from input to output. Inference stops here. Training continues by comparing predictions with receipts.']]
 nodes.forEach(([t,d])=>make(chain,'button',t,()=>{desc.textContent=d}))
 desc.textContent=nodes[1][1]
 bars.replaceChildren();const peak=Math.max(...m.history,.000001)
 m.history.forEach((v,i)=>{const bar=make(bars,'span');bar.style.height=Math.max(2,v*100/peak)+'%';bar.title='Epoch '+(m.epoch-m.history.length+i+1)+' · '+v.toFixed(5)})
 result.textContent='Epoch '+m.epoch+' · Mean squared error '+loss(m.w,m.b).toFixed(5)+' · Validation (4) ₹'+predict(4,m.w,m.b).toFixed(2)+' / ₹8'
 explanation.textContent=m.w*3+m.b<=0&&m.w+m.b<=0?'All three inputs reached a flat part of ReLU. The gradients are zero. Increase the weight to restart learning.':'Each bar shows the average squared miss on the three training receipts. Lower is better. Only the latest 40 measurements are shown. Changing weight or bias by hand starts a new run.'
 }
 for(const n of [1,10])make(buttons,'button','Train '+n+(n===1?' epoch':' epochs'),()=>{for(let i=0;i<n;i++){[m.w,m.b]=train(m.w,m.b,m.rate);m.epoch++;m.history.push(loss(m.w,m.b));if(m.history.length>40)m.history.shift()}draw()})
 make(buttons,'button','Reset model',()=>{Object.assign(m,{w:1,b:0,x:6,rate:.1,epoch:0,history:[loss(1,0)]});draw()})
 const more=make(block,'details');make(more,'summary','Why do the bars change?')
 make(more,'p','An epoch uses the full training set once. Backpropagation works backwards from each error to measure how changing a weight or bias affects the loss. These sensitivities are gradients. Gradient descent moves against them. The learning rate sets the step size. Here we optimize half the mean squared error and display the full mean squared error.')
 make(more,'p','When a rule misses even the training examples it may be underfitting. If training improves while validation gets worse, check for overfitting. Three tidy receipts cannot demonstrate real-world reliability. Keep a separate final test for after you choose settings.')
 draw()
}
