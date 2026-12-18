export const sequence=[
['Documents','Select a set of notes. This collection is the knowledge base, separate from what a model learned.'],
['Read text','Read plain text. A scanned page would first need software that recognizes printed letters.'],
['Chunks','Split the text into short passages. Small pieces help focus the search but can separate a fact from its meaning.'],
['Encode','Give each word a position and count it. The resulting list of numbers is a vector. Learned embeddings can also connect words with similar meanings.'],
['Index','Store each list beside its original passage and source number. This tiny collection lives in browser memory.'],
['Question','A learner asks a question. With no access to private notes, a language model cannot reliably know what happened in class.'],
['Query vector','Count the question words using the same positions. A real embedding model would also need compatible representations.'],
['Compare','Compare the direction of the lists using cosine similarity. Higher means more shared language here, not a probability of truth.'],
['Retrieve','Keep the highest scoring matching passages. More passages may add clues or distract from the answer.'],
['Prompt','Combine instructions, the question and the retrieved evidence. Together these are the prompt.'],
['Language model','A large language model is software trained to predict pieces of text. Its context window limits how much it can consider at once. This lab shows its input only.'],
['Answer','This offline demonstration quotes the best matching passage. A real model would generate an answer and could still make a mistake.'],
['Sources','Open the original text and check the claim. Even a perfect quotation can be outdated.']
].map(([name,note])=>({name,note}))
export const sample='Yesterday the professor marked binary search and sorting as important exam questions. The practical lab meets on Friday in room twelve. The project report is due on Monday. Remember to bring your laptop for the lab.'
export function compute(doc,q,size,k,mode){
 const source=mode==='Missing'||mode==='Without RAG'?'':mode==='Irrelevant'?'The cafeteria opens at noon. Lunch is served outside.':mode==='Outdated'?'Last term the professor marked graphs as important exam questions.':doc
 const words=source.match(/\S+/g)||[],chunks=[]
 for(let i=0;i<words.length;i+=size)chunks.push(words.slice(i,i+size).join(' '))
 const terms=t=>t.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter(w=>!['the','what','as','did','is','a','and','are','my','which','in','on','for','to'].includes(w))||[]
 const vec=t=>{let v=new Map;for(let w of terms(t))v.set(w,(v.get(w)||0)+1);return v}
 const norm=v=>Math.hypot(...v.values())||1,Q=vec(q)
 const all=chunks.map((text,i)=>{let v=vec(text);let score=[...v].reduce((n,[w,c])=>n+c*(Q.get(w)||0),0)/(norm(v)*norm(Q));return{text,v,score,i}})
 const best=all.filter(x=>x.score>0||mode==='Irrelevant').sort((a,b)=>b.score-a.score).slice(0,k)
 const refs=best.map(x=>'['+(x.i+1)+'] '+x.text).join('\n')
 const vector=v=>[...v].slice(0,14).map(([w,n])=>w+' × '+n).join(' · ')||'No searchable words'
 const prompt='Use only evidence. If missing, say so.\n'+q+'\n'+refs
 const reply=mode==='Irrelevant'?'Forced unrelated result. This cannot support the answer.':mode==='Without RAG'?'No notes supplied. A guess would be unreliable.':best.length?(mode==='Outdated'?'Older source! ':'')+'Matching excerpt — '+best[0].text:'No matching evidence. Try another question or document.'
 return [source||'No source supplied',words.length+' words read',all.map(x=>'['+(x.i+1)+'] '+x.text).join('\n'),all.map(x=>'['+(x.i+1)+'] '+vector(x.v)).join('\n'),all.length+' vectors stored with passage IDs',q,vector(Q),all.map(x=>'['+(x.i+1)+'] '+x.score.toFixed(3)).join(' · '),refs,prompt,prompt,reply,refs]
}
export function mount(root,controller){
 root.innerHTML='<h3>Ask your notes</h3><p>Local word counts and direct quotations. No AI service receives your text.</p><select aria-label="Evidence scenario"><option>With RAG</option><option>Without RAG</option><option>Irrelevant</option><option>Missing</option><option>Outdated</option></select><label>Class notes · edit or choose a text file<textarea rows="4" maxlength="12000"></textarea></label><input aria-label="Load plain text" type="file" accept=".txt,text/plain"><label>Question<input type="text" maxlength="350" value="What questions did the professor mark as important?"></label><label>Words per passage <select><option>6</option><option selected>12</option><option>24</option></select></label><label>Results <select><option>1</option><option selected>2</option><option>3</option></select></label><button class="primary">Follow the evidence</button><output></output>'
 const [mode,size,k]=root.querySelectorAll('select'),[file,q]=root.querySelectorAll('input'),doc=root.querySelector('textarea'),out=root.querySelector('output')
 doc.value=sample
 function sync(){const data=compute(doc.value,q.value,+size.value,+k.value,mode.value);root.result=data;out.textContent=data[11];root.report?.()}
 root.oninput=sync;root.querySelector('button').onclick=()=>{sync();controller.seek(0,true);document.querySelector('#sceneFrame').scrollIntoView({block:'center'})}
 file.onchange=async()=>{let f=file.files[0];if(!f)return;if(f.size>12000||!f.name.toLowerCase().endsWith('.txt')){out.textContent='Choose a .txt file up to 12 KB.';return}doc.value=await f.text();mode.selectedIndex=0;sync()}
 sync()
}
const evidenceChain=[
['Notes you choose','Approved collection','The system has no private class evidence.'],
['File contents','Readable words','A scanned image may look blank to text search.'],
['Readable words','Numbered passages','A long file may exceed what the reader can handle at once.'],
['Each passage','Word counts','There is no numerical comparison in this version.'],
['Counts and source IDs','Searchable collection','You would need to recompute the document entries for each question.'],
['What you want to know','Question text','The search has no target.'],
['Question text','Comparable word counts','Incompatible coordinates give meaningless scores.'],
['Question and passage counts','Match scores','Picking the first page may miss the relevant one.'],
['Scores and original notes','Selected quotes','With no evidence the answer cannot be checked against the notes.'],
['Question and quotes','One set of instructions','A language model cannot use passages it never receives.'],
['Instructions and evidence','Input for an answering model','Search can still show a quote. It cannot write an explanation by itself.'],
['Highest matching passage','Verbatim excerpt in this demo','You can still read the retrieved sources directly.'],
['Passage IDs','Checkable references','A reader has a harder time spotting a mistaken or stale claim.']
]
sequence.forEach((s,i)=>{let [a,b,c]=evidenceChain[i];s.detail='Input — '+a+'. Output — '+b+'. If skipped — '+c})
