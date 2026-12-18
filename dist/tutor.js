import {paths as guided} from './paths.js'
import {bridges} from './bridges.js'
import {cases} from './cases.js'
import {notes} from './guide.js'
import {byId} from './data.js'
import {paths} from './paths.js'
const sources=["https://arxiv.org/abs/2005.11401","https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.CountVectorizer.html","https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works","https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html","https://docs.nvidia.com/cuda/archive/13.4.2/cuda-programming-guide/01-introduction/introduction.html","https://computing.llnl.gov/sites/default/files/2025-11/llnl-pres-842277.pdf#page=18","https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-mechanics-basics","https://docs.kernel.org/6.0/admin-guide/mm/concepts.html","https://www.postgresql.org/docs/current/tutorial-select.html","https://git-scm.com/docs/user-manual.html","https://csrc.nist.gov/glossary/term/firewall","https://docs.python.org/3.13/glossary.html","https://docs.docker.com/learn/content/what-is-a-container/","https://uefi.org/sites/default/files/resources/UEFI_Spec_2_9_2021_03_18.pdf#page=145"]
sources.push(...["https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction","https://www.typescriptlang.org/docs/handbook/2/basic-types","https://dev.java/learn/first-steps/first-java-code/launch-simple-source-code-programs/","https://datatracker.ietf.org/doc/html/rfc9293","https://courses.cs.cornell.edu/cs3410/2026sp/notes/logic.html","https://cloud.google.com/learn/what-is-cloud-computing","https://www.nist.gov/publications/blockchain-technology-overview","https://arxiv.org/abs/1706.03762","https://csrc.nist.gov/pubs/sp/800/63/4/final","https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Video_codecs"])
const words={
'Data':'Information stored as numbers, words, images or other patterns.',
'Computer':'A physical device that follows instructions and works with information.',
'Hardware':'Physical parts you can touch, such as a screen or chip.',
'Software':'Instructions and information that tell a device how to perform a task.',
'Program':'A set of instructions for a computer to carry out.',
'Chip':'A tiny piece of material containing electronic circuits.',
'Processor':'A part that carries out instructions. CPU means central processing unit.',
'Memory':'Space for holding information while work is happening.',
'Algorithm':'A precise series of steps for a task, like a recipe.',
'Server':'A program or computer that supplies something another program asks for.',
'Network':'Connected devices that can send each other information.',
'Signal':'A change, such as a high or low voltage, that carries information.',
'Storage':'Where saved information stays even after power is turned off.',
'Packet':'A small addressed bundle of information carried by a network.',
'Kernel':'The trusted centre of the operating system that manages resources.',
'AI':'Artificial intelligence. Software that can perform tasks like identifying objects, planning or writing.',
'Model':'A mathematical recipe that turns an input into a prediction or other output.',
'Training':'Adjusting numbers in a model using examples.',
'Language model':'A model that predicts pieces of text. A large one is called an LLM.',
'Tokenization':'Breaking text into pieces called tokens. A piece may be only part of a word.',
'Document':'A source such as a page of class notes, stored separately from the model.',
'Knowledge base':'A collection of sources available to search.',
'Chunk':'A short section of a document, like one paragraph.',
'Vector':'An ordered list of numbers, like coordinates on a map.',
'Embedding':'A learned list of numbers describing an item. Similar meanings can have similar lists.',
'Vector database':'Software that stores lists of numbers and can find nearby ones.',
'Similarity search':'Finding items close to a query by a chosen measure. Semantic search looks for related meanings.',
'Context':'Information available for this answer. A context window is the maximum number of pieces a model can consider together.',
'Prompt':'The instructions, question and any evidence supplied to a model.',
'Generation':'Producing an answer one piece at a time.',
'VRAM':'Video random-access memory. Holds graphics data for a graphics processor.',
'PCIe':'Peripheral Component Interconnect Express. A fast link used by many add-in devices.',
'Driver':'Software that helps the operating system control a particular device.',
'Rendering':'Calculating the image to show from shapes, colours and lighting.',
'Machine learning':'A way to build software by learning patterns from examples.',
'Bit':'A single zero or one. Eight bits make one byte.',
'Voltage':'A difference in electrical potential that can drive current.',
'Current':'The flow of electric charge.',
'IP':'Internet Protocol. Rules for addressing and forwarding packets.',
'HTTP':'Hypertext Transfer Protocol. Rules for requesting web resources.',
'TLS':'Transport Layer Security. Protects information in transit.',
'URL':'Uniform Resource Locator. An address for a resource.',
'GPU':'Graphics processing unit, a chip that handles many similar calculations together.',
'RAM':'Random-access memory, the computer’s temporary work space.',
'CPU':'Central processing unit, the chip that executes program instructions.',
'Operating system':'The software that shares the computer’s parts among apps.',
'Input':'What goes into a process, such as a question.',
'Output':'What comes out of a process, such as an answer.',
'Runtime':'Software that provides what a program needs while it runs.',
'Branch':'A name that tracks one line of changes to a project.',
'Bytecode':'Instructions for a software reader called a virtual machine.',
'Firmware':'Instructions kept on a device to start or control its hardware.',
'UEFI':'Unified Extensible Firmware Interface. Rules for how startup software and an operating system work together.',
'POST':'Power-on self-test. Early checks that parts of the device can start.',
'SSD':'Solid-state drive. Electronic storage for saved files.',
'ALU':'Arithmetic logic unit. The calculator circuit inside a processor.',
'Graphics':'Pictures and moving images.',
'Pixel':'One small point of colour in an image.',
'Cache':'A nearby copy saved to avoid repeating a slower operation.',
'Controller':'A small circuit or program that manages a specific device or task.',
'Protocol':'Agreed rules for exchanging messages.',
'Gradient':'Numbers showing how a small change to each setting affects a result.',
'Weight':'A number that adjusts how much an input contributes.',
'Bias':'An extra number added to a calculation before the next operation.',
'Prediction':'An estimate based on the available information.',
'Library':'Reusable software that supplies tools to another program.',
'Query':'A question or request for particular information.',
'Database':'An organized collection of information that software can search or change.',
'Application':'A program for a particular job, like drawing or reading.',
'API':'Application programming interface. Rules for how one program asks another for something.',
'Qubit':'A quantum bit. A physical system with two basic measurement outcomes.',
'Input device':'Something you use to send a command into a computer, like a keyboard.'
}
const $=id=>document.getElementById(id)
function entry(host,title,body,open=false){let d=document.createElement('details'),a=document.createElement('summary'),p=document.createElement('p');a.textContent=title;p.textContent=body;d.append(a,p);d.open=open;host.append(d);return d}
Object.assign(words,{
"Feature":"One clue about an example, such as the size of a house.",
"Label":"A known answer paired with a practice example.",
"Classifier":"A rule that picks a group for an example.",
"Classification":"Choosing a category, like spam or wanted.",
"Regression":"Estimating a number, such as the price of a house.",
"Cluster":"A group of items that look similar under a chosen rule.",
"Layer":"A collection of calculations performed at one stage of a model.",
"Token":"A piece of text that a language model treats as one unit.",
"Encoder":"A calculation that represents an input using numbers.",
"Decoder":"A calculation that uses a representation to produce output such as text.",
"Transformer":"A model design that lets pieces of information use clues from other pieces.",
"Parameter":"A setting learned from examples, such as how strongly to use one clue.",
"Architecture":"The plan for how the parts fit together.",
"Loss":"A number measuring how far a guess is from the answer under a chosen rule.",
"Overfit":"To learn quirks of practice examples so closely that performance suffers on new ones.",
"Probability":"A chance between zero and one, where one means certain.",
"Vector database":"A way to store lists of numbers with their original items so similar items can be found.",
"Cosine similarity":"A score comparing the directions of two lists of numbers. For these nonnegative word counts, matching proportions score one and no shared words score zero when both lists are nonempty.",
"Embedding model":"A learned rule that turns an item into a list of numbers useful for comparing it with other items.",
"LLM":"Large language model. Software trained to predict pieces of language from nearby clues.",
"LLMs":"Large language models. Programs that learn patterns in text.",
"DBSCAN":"Density-Based Spatial Clustering of Applications with Noise. A rule that links crowded neighbourhoods.",
"HTTP":"Hypertext Transfer Protocol. Rules for asking for web pages and getting replies.",
"SYN":"Synchronize. Starts coordination of the numbers used to put a stream in order.",
"ACK":"Acknowledgement. A message confirming progress in receiving information.",
"UDP":"User Datagram Protocol. Sends separate messages without promising ordered delivery.",
"DNS":"Domain Name System. Looks up information associated with a name such as a web address.",
"TCP":"Transmission Control Protocol. Carries an ordered stream across a network.",
"OS":"Operating system. The program that manages shared parts of a computer.",
"DRAM":"Dynamic random-access memory. Cells need frequent refreshing to retain values.",
"XOR":"Exclusive OR. Two different input bits give one. Equal bits give zero.",
"Softmax":"A calculation that converts scores to positive shares adding up to one.",
"Index":"A shortcut from a value to the place where a record is stored.",
"Port":"A numbered service entrance in network software, or a physical connection on a device.",
"Transaction":"A set of changes that can succeed together or be undone together.",
"API":"Application programming interface. Rules for how one program can request a service from another."
})
export {words}
Object.assign(words,{
 'NAND':'Not AND. A switch rule that outputs zero only if both inputs are one. NAND flash uses groups of connected memory cells to keep data without power.',
 'MOSFET':'Metal oxide semiconductor field effect transistor. Voltage at a control point changes how easily current passes through.',
 'CMOS':'Complementary metal oxide semiconductor. Two kinds of switches work together so a steady result can use little power.',
 'AAAA':'An address record for the newer Internet Protocol version 6. Four letters name the record type.',
 'CNAME':'Canonical name. A record that points one name at another name.',
 'REST':'Representational state transfer. A design style where requests identify resources, such as a particular book, and use standard operations.',
 'RPC':'Remote procedure call. Ask another program to carry out a named operation.',
 'UI':'User interface. What you use to control an app, such as its buttons and menus.',
 'SQL':'Structured Query Language. A language for asking questions about tables and changing stored data.',
 'RAG':'Retrieval-augmented generation. Find evidence and supply it to a writer before it answers.',
 'HTTPS':'Hypertext Transfer Protocol Secure. Protects messages between a browser and a site while they travel. A protected connection can still lead to false information.',
 'JVM':'Java virtual machine. Software that runs translated Java instructions on a particular computer.',
 'JIT':'Just in time. Translate instructions while a program runs, often to speed up repeated work.',
 'QUIC':'A protected way to carry multiple streams of messages over a network. Losing a piece of one stream need not stop delivery of the others.',
 'HTML':'Hypertext Markup Language. Labels parts of a page as headings, paragraphs, links and more.',
 'ML':'Machine learning. A computer builds a rule from examples.',
 'ISA':'Instruction set architecture. The operations and rules a processor promises to programs.',
 'AMD':'Advanced Micro Devices, a company that designs processors and graphics chips.',
 'HPC':'High-performance computing. Many workers tackle parts of a large calculation.',
 'NVIDIA':'A company that designs chips and tools for graphics and other calculations.',
 'CUDA':'A toolkit and programming system for running many calculations on compatible NVIDIA chips.',
 'FLAN':'Fine-tuned language net. Extra practice following instructions across many tasks.',
 'Attention':'A learned way to choose how much information to mix in from other pieces.',
 'Inference':'Using a trained model on an input to get an answer.',
 'Backpropagation':'A calculation that traces how much adjustable numbers affect an error score.',
 'Context window':'The amount of material a model can work with together, counted in pieces called tokens.',
 'Derivative':'How quickly a result changes as one input changes slightly. A steep slope means a large change.',
 'Permutation':'The same items arranged in a particular order.',
 'Leakage':'When clues reveal an answer during practice or testing that would be unavailable in real use.',
 'Threshold':'A cutoff where a decision changes. A score at or above the cutoff might trigger a warning.',
 'Nonlinear':'A change in input can have different effects depending on the starting point. The graph need not be a straight line.',
 'Gate':'A rule controlling what passes through. A digital gate combines bits. In a learning model a gate can allow part of a value through.',
 'Latency':'The delay between an action and its effect.',
 'Bandwidth':'How much information a connection can carry in a given time.',
 'Container':'A running environment for a program that can share the operating system with other programs while keeping many resources separate.',
 'Pod':'In Kubernetes, one or more containers placed together on the same machine.',
 'Register':'A tiny place inside a processor that holds a value for immediate use.',
 'Scalability':'How well a design handles more users, data or work.',
 'Fine-tuning':'Additional training on selected examples to change how a model behaves.',
 'Quantization':'Representing values with fewer possible choices, such as rounding prices to whole rupees.',
 'Modality':'A kind of information, such as sound, pictures or text.',
 'Prompt':'What you give a model to respond to, including your question and any supplied examples.'
})
export function termsFor(text){
 return Object.entries(words).filter(([w])=>new RegExp('\\b'+w+'(?:s|es)?\\b',w==='AND'||w==='OR'?'':'i').test(text))
}
const basics={hardware:'Hardware Chip Processor Signal Memory Bit Voltage Current',ai:'AI Model Training Algorithm Data',software:'Computer Program Software Algorithm',web:'Network Server Packet IP HTTP TLS URL',security:'Network Server Data Packet',data:'Data Storage Program',cloud:'Server Network Software',engineering:'Software Program',emerging:'Computer Hardware Bit'}
export function teach(l,open,controller){
 const [title,intro,why,compare]=notes[l.id],host=$('coach'),steps=paths[l.id]||l.steps
 $('firstLook').textContent=title+' · '+intro
 host.replaceChildren();$('lessonName').textContent=title
 entry(host,'Why do we need it?',why,true)
 if(cases[l.id]){const [title,text,fail]=cases[l.id];const walk=entry(host,title,text);entry(walk,'What could change the result?',fail)}
 let glossary=entry(host,'Words you may need','Choose a word to see what it means here.')
 const terms=l.id==='rag'?Object.keys(words).slice(15,30):basics[l.domain].split(' ')
 if(l.id==='gpu')terms.push('CPU','RAM','VRAM','PCIe','Driver','Rendering','Operating system','Machine learning')
 const full=JSON.stringify([l,notes[l.id],guided[l.id],bridges[l.id],cases[l.id]]).toLowerCase()
 for(const w of new Set([...terms,...Object.keys(words).filter(w=>new RegExp('\\b'+w+'(?:s|es)?\\b','i').test(full)&&!['AND','OR'].includes(w)), 'Computer','Data','Software','Input','Output']))if(words[w]){
 let d=entry(glossary,w,words[w]);let related=Object.values(byId).find(x=>x.name.toLowerCase()===w.toLowerCase());if(related&&related!==l){let b=document.createElement('button');b.textContent='Explore '+related.name;b.onclick=()=>open(related.id);d.append(b)}}
 if(l.id==='rag'){
 entry(host,'Three words, one idea','Retrieval means finding useful notes. Augmented means adding those notes to the question. Generation means writing an answer with that extra information.',true)
 entry(host,'Where is this used?','A study assistant searches class PDFs. A support tool finds a return policy. A research assistant retrieves papers. A company assistant searches permitted internal pages. A coding helper looks up documentation for the right version.')
 entry(host,'What can go wrong?','Searching cannot recover a missing page. Word matches can miss synonyms. A stale policy can outrank the new one. A writer can misquote even the right page. Check access, date and original source before trusting the answer.')
 entry(host,'Why do the numbers look different?','This lab counts words so you can check each number. Many real systems instead use learned embeddings, keyword scoring or a combination. A vector database is optional. A higher match score does not measure truth.')
 }
 entry(host,'When would I choose something else?',compare)
 const map=entry(host,'How do the parts work together?','Choose a stop to pause the model there.')
 steps.forEach((a,i)=>{const b=document.createElement('button');b.textContent=(i+1)+' · '+a.name;b.onclick=()=>{controller.seek(i);$('sceneFrame').scrollIntoView({block:'center'})};map.append(b)})
 const graph=entry(host,'Connected technologies','Open a related lesson and use Back to return.')
 graph.className="networkTree";const head=document.createElement('strong');head.textContent=l.name;graph.append(head)
 const links=new Map()
 const add=(id,type)=>{if(byId[id]&&id!==l.id&&!links.has(id))links.set(id,type)}
 const edges={rag:{ai:'Foundation',llm:'Answer writer',embeddings:'Optional encoding','vector-database':'Optional store',assistant:'Application'},cpu:{binary:'Foundation',alu:'Inside',gpu:'Compare',game:'Application'},ram:{ssd:'Compare',cache:'Related',game:'Application'},gpu:{'neural-network':'Used by',cpu:'Compare',game:'Application'},tcp:{networks:'Foundation',website:'Application'},quantum:{binary:'Compare'},video:{networks:'Foundation'},llm:{transformer:'Architecture',attention:'Inside',assistant:'Application'},training:{inference:'Compare',backpropagation:'Method'},database:{'vector-database':'Specialization'},'cloud-computing':{deployment:'Application'},'operating-systems':{'system-calls':'Interface',scheduling:'Inside','virtual-memory':'Inside'}}
 for(let [id,type] of Object.entries(edges[l.id]||{}))add(id,type)
 if(l.id==='gpu'){for(let id of ['cpu','ram','motherboard','operating-systems'])add(id,'Works with');add('neural-network','Used by');add('game','Application')}
 for(const part of l.parts)add(part.id,l.id==='laptop'||l.id==='cpu'?'Inside':'Related')
 for(const o of Object.values(byId))if(o.parts.some(p=>p.id===l.id))add(o.id,'Linked from')
 for(const [id,type] of links){let b=document.createElement('button');b.textContent=type+' · '+byId[id].name;b.title=notes[id][1];b.onclick=()=>open(id);graph.append(b)}
 entry(host,'Can I explain it back?',intro+'\n\n'+steps.map(a=>a.name).join(' → ')+'\n\nTry explaining how this works in your own words. '+l.example)
 if(l.record)return
 let ref={javascript:14,typescript:15,java:16,tcp:17,transistor:18,alu:18,binary:18,'logic-gates':18,semiconductor:18,'cloud-computing':19,blockchain:20,transformer:21,attention:21,llm:21,authentication:22,video:23,firewall:10,rag:0,embeddings:1,'vector-database':1,cpu:4,gpu:4,laptop:13,docker:12,quantum:6,ram:7}[l.id]??{hardware:7,software:11,security:10,engineering:9,ai:3,data:8,web:2,cloud:12,emerging:6}[l.domain]
 let link=document.createElement('a');link.href=sources[ref];link.rel='noreferrer';link.target='_blank';link.textContent='Explore this field · '+new URL(link.href).hostname;host.append(link)
}
export function level(l,i){
 const [title,intro,why,compare]=notes[l.id]
 $('definition').textContent=[intro,l.definition,l.depth[1],l.depth[2]][i]
 $('explainHeading').textContent=['In everyday life','How it works','Inside the system','Design trade-offs'][i]
 $('explanation').textContent=[l.example,l.depth[0],l.depth[2],compare][i]
 $('example').parentElement.hidden=!i
}
Object.assign(words,{
 AND:'Both bits must be one for the result to be one.',
 OR:'At least one bit must be one for the result to be one.',
 SVM:'Support vector machine. One common form separates groups with a boundary that leaves a wide gap.',
 KNN:'K-nearest neighbors. Choose a number K of similar examples and use their answers to help with a new one.',
 PCA:'Principal component analysis. Find directions that capture large differences in measurements and use fewer of them to summarize the data.',
 GMM:'Gaussian mixture model. Describe overlapping groups with bell-shaped patterns and estimate how well an example fits each.',
 HMM:'Hidden Markov model. Estimate an unseen sequence such as weather from visible clues such as umbrellas.',
 MLP:'Multilayer perceptron. Several layers of calculations combine clues to recognize complicated patterns.',
 CNN:'Convolutional neural network. Reuse a small pattern detector at many places, for example across a photo.',
 RNN:'Recurrent neural network. Update a summary each time another piece arrives.',
 LSTM:'Long short-term memory. A network that learns how much to keep, add or reveal from a running memory.',
 GRU:'Gated recurrent unit. Learned controls decide how to blend a running summary with new clues.',
 VAE:'Variational autoencoder. Learn a range of compact descriptions for each example and rebuild examples from sampled descriptions.',
 GAN:'Generative adversarial network. A maker tries to fool a judge that learns to spot imitations.',
 GNN:'Graph neural network. Items connected by links exchange clues to improve their descriptions.',
 SSM:'State space model. Track a changing situation by updating an internal summary as observations arrive.',
 GPT:'Generative pre-trained transformer. A model that practises on many examples before generating new content.',
 BERT:'Bidirectional Encoder Representations from Transformers. Read both sides of a word to build a description suited to that sentence.',
 CLIP:'Contrastive Language–Image Pre-training. Learn to match pictures and captions by comparing correct pairs with mismatches.',
 NLP:'Natural language processing. Methods for working with the languages people speak or write.',
 SLM:'Small language model. A language model with relatively few learned numbers. There is no single size cutoff.',
 VLM:'Vision-language model. Learn connections between pictures and words to handle tasks such as answering questions about a photo.',
 TTS:'Text to speech. Turn written words into spoken sound.'
})
Object.assign(words,{
 CMD:'Command Prompt, the Windows command interpreter cmd.exe.',
 PATH:'A named list of folders searched when looking for programs. Its name means a search path.',
 CLI:'Command-line interface. A way to ask a program to act by typing instructions.',
 GUI:'Graphical user interface. A screen of controls such as icons and buttons.',
 GNU:'GNU’s Not Unix. A project that develops free software including many command-line tools.',
 POSIX:'Portable Operating System Interface. Shared rules for programs and tools across operating systems.',
 APT:'Advanced Package Tool. Finds and manages software on Debian-based machines.',
 DNF:'Dandified YUM. A package manager used by Fedora and related systems.',
 WSL:'Windows Subsystem for Linux. Runs Linux tools alongside Windows applications.',
 SSH:'Secure Shell. An encrypted way to connect to another computer with permission.'
})
Object.assign(words,{FF:'Two hexadecimal digits, each worth 15. Together they represent 255.',UTF:'Unicode Transformation Format. UTF-8 is a rule for writing text as bytes.'})
Object.assign(words,{NT:'The Windows operating system family underlying current desktop Windows.',XNU:'The core operating system software used by macOS.'})
