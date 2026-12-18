# Cortex 9 • Implementation review

210 lessons, 1,015 original-format stages and 361 remaining catalogue entries. Studio traces are separate views and do not inflate the stage count. The audit checks structural coverage. A passing row cannot establish that a learner understands a topic.

|Request|Implementation and evidence|Remaining work|
|---|---|---|
|1 Learning objective|Direct entry, prerequisite explanations and transfer questions|Independent beginner study|
|2 Visual selection|Flow lessons default to a two-dimensional trace. Hardware retains spatial controls.|Review individual layouts|
|3 Teaching sequence|Six lesson levels and inline definitions|Editorial review of each transition|
|4 Python|12 stages and three CPython examples|No arbitrary code execution|
|5 Machine learning|17-stage case study, adjustable training and held-out measurement|More examples for deeper networks|
|6 Model families|15-stage GPT explanation and comparison scenario|Expand equivalent walkthroughs for other families|
|7 Navigation|Nested branches, search, breadcrumbs, history and isolation|Some lessons only have process stages and related topics|
|8 Scenarios|Seven custom traces with input and output|Other traces show adjacent stages instead of actual data|
|9 Applications|Portal session, website, mobile photo and desktop editor|More infrastructure variants|
|10 Supporting material|Prerequisites, examples, quiz and cards|Improve weaker explanations|
|11 Curriculum|Per-lesson graph audit and gap list|361 catalogue entries remain|
|12 Interface|Domain accents, responsive controls and active step|Mobile hardware and accessibility review|
|13 Welcome|Skippable opening with actual lesson name|Device timing checks|
|14 Depth|Three modes connected to six levels|Improve per-stage detail|
|15 Exemplars|Python, GPT and notebook cases|Learner testing|
|16 Strategy|Shared studio and visual audit per lesson|Visual action classifications are heuristic|
|17 Verification|Automated suites and targeted desktop browser checks|Full cross-device regression|
|18 Understanding|Worked questions and prediction prompts|Measure retention|
|19 Selection|Decision questions and trade-offs|Technology histories are incomplete|
|20 Operating systems|20 dimensions across three systems plus new OS lessons|Native installation and performance comparisons|
|21 Comparisons|20 topic scenarios|Expand sourcing and release-specific coverage|
|22 Narration|Six selectable scopes, passage controls and speed|Browser voice unavailable in preview|
|23 Component speech|Selected part and step transcripts|Further branch coverage|
|24 Resource use|On-demand browser speech and cancellation|Audible multi-device validation|
|25 Engineering judgment|Revealable reasoning and trade-offs|Assess transfer with independent learners|
|26 Languages|Python curriculum build and JavaScript runtime|No need identified for additional infrastructure|
|27 Repository|Checks, ignore rules and architecture documentation|Review historical documents before public release|
|28 GitHub|Requested destination unavailable during review|No public push confirmed|
|29 README|Architecture and coverage with no deployment or launch links|Keep in sync with releases|
|30 Access|Restricted audience configured. Signed-out root and script checks returned 401 before release.|Recheck after publishing and on any new domain|
|31 Report|Coverage, checks and limitations below|GitHub confirmation outstanding|

## Browser checks

Verified laptop to L1 navigation, component transcript, Python disassembly, the operating system comparison, a ten-epoch notebook run and changing learning depth at the session step of the web application trace. Speech failed on the preview device and the transcript remained available. A mocked speech controller test cannot establish audible playback.

# Independent entry matrix

6492 automated assertions across 5012 card placements. Shared explanations recur across lessons. 44 prerequisite entries and 183 dictionary entries. Each row passed route lookup, distinct opening question, three-part trace, six populated levels, declared dependency order, challenge and text checks. Order is checked against extra learning milestones for LLM, RAG, Kubernetes, CUDA, API and quantum computing. Vocabulary flags are uppercase strings without standalone dictionary keys, including product names or words expanded in the text. A blank flag column does not rule out jargon. Last column records the misconception or challenge to check with a learner. All rows still need human assessment.

|Route|Domain|Entry question|Local prerequisites|Cards 0–5|Review terms|Transfer check|
|---|---|---|---|---|---|---|
|#lesson/laptop|hardware|How does a closed box become a working desk?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 9 / 3 / 3|—|No. The machine also needs working parts and instructions to start them.|
|#lesson/cpu|hardware|How does a calculator find 2 + 3?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|The same instruction now gives 6. Changing the information did not change the instruction.|
|#lesson/motherboard|hardware|How does a saved photo get from one part to another?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 4 / 3 / 3|—|No. Having space and having a path to that space are separate needs.|
|#lesson/keyboard|hardware|How does the computer know which letter you pressed?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 3 / 3 / 3|—|Yes. The keyboard reports a key. The selected layout and other keys help determine the symbol.|
|#lesson/gpu|hardware|Why split a picture among many workers?|computer → data → code → bit → chip → memory → graphics → program|3 / 6 / 3 / 3 / 3 / 3|—|No. Each paints one square per round here. If all 8 stay busy, they need 12 rounds.|
|#lesson/ram|hardware|Where does your unfinished drawing live?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 4 / 3 / 3|—|No. It helps fit more work. A lasting copy must have been saved elsewhere.|
|#lesson/ssd|hardware|Why is a saved drawing still there tomorrow?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 4 / 3 / 3|—|Only if a program wrote a copy, for example by saving automatically.|
|#lesson/battery|hardware|What powers a laptop on a train?|computer → data → bit → power → code → chip|3 / 4 / 3 / 3 / 3 / 3|—|Only at the same average rate of use, assuming comparable losses.|
|#lesson/cooling|hardware|Why does a laptop get noisier during a game?|computer → data → bit → power → code → chip|3 / 4 / 3 / 3 / 3 / 3|—|No. Heat moves into the surrounding air.|
|#lesson/cpu-cores|hardware|Could two cooks make breakfast faster?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 4 / 3 / 3|—|No. Some steps must wait for earlier results.|
|#lesson/alu|hardware|Where inside the computer is a sum actually made?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 4 / 3 / 3|—|No. Storage holds values. The adding circuit combines them.|
|#lesson/registers|hardware|How can a worker keep two numbers close at hand?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 3 / 3 / 3|—|No. One slot now has the new value. A separate copy would be needed.|
|#lesson/cache|hardware|Why keep the same book beside your bed?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 4 / 3 / 3|—|The nearby copy may not help. A new trip may be necessary.|
|#lesson/transistor|hardware|Can one electrical signal control another?|computer → data → bit → power → code → chip|3 / 4 / 3 / 4 / 3 / 3|—|A push between the ends and a complete path are also needed.|
|#lesson/logic-gates|hardware|How could a door require two buttons together?|computer → data → bit → power → code → chip|3 / 4 / 3 / 4 / 3 / 3|—|OR accepts either button. AND requires both.|
|#lesson/binary|hardware|Can four lights show the number five?|computer → data → bit|3 / 1 / 3 / 4 / 3 / 3|—|Turn on 4 and 2. The other lights stay off.|
|#lesson/programming-languages|software|How do we give a machine clear directions?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|Yes. The author may have described the wrong task correctly.|
|#lesson/compiler|software|How does a written instruction become something a machine can run?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|A number or another expression is missing after the plus sign.|
|#lesson/internet|web|How can a picture reach a friend far away?|computer → data → code → net → server|3 / 3 / 3 / 5 / 3 / 3|—|No. Nearby devices can stay connected even when the outside connection is broken.|
|#lesson/dns|web|Why can you type a name instead of remembering a number?|computer → data → code → net → server|3 / 3 / 3 / 4 / 3 / 3|—|No. The computer at the address still has to respond.|
|#lesson/api|web|How can two programs agree on what to ask and return?|computer → data → code → net → server → program|3 / 4 / 3 / 5 / 3 / 3|—|It needs the location or an agreed default. The rules decide how it reports the missing information.|
|#lesson/frontend|web|What happens when you tap a counter?|computer → data → code → net → server → program|3 / 4 / 3 / 4 / 3 / 3|—|No. A device can count locally.|
|#lesson/backend|web|Who gets the last seat when two people tap together?|computer → data → code → net → server → program|3 / 4 / 3 / 5 / 3 / 3|—|No. The shared service must protect the reservation when requests arrive together.|
|#lesson/database|data|How does a library find book 42 among thousands?|computer → data → code → store → net → server|3 / 4 / 3 / 4 / 3 / 3|—|Several copies can share a title. A unique number distinguishes them.|
|#lesson/neural-network|ai|How can many small decisions help recognize a picture?|computer → data → code → ai → ml → model → networks → predict|3 / 6 / 3 / 4 / 3 / 3|—|No. Other clues may still give the same label the largest score.|
|#lesson/embeddings|ai|How could a computer find “kitten” when you typed “cat”?|computer → data → code → ai → ml → model → vector → embed → store|3 / 7 / 3 / 4 / 3 / 3|—|No. Two statements can discuss the same thing and contradict each other.|
|#lesson/vector-database|ai|How can a library search by resemblance?|computer → data → code → ai → ml → model → vector → embed → store|3 / 7 / 3 / 4 / 3 / 3|—|Nearby coordinates may have unrelated meanings. Compare items encoded in a compatible space.|
|#lesson/rag|ai|Your friend missed class. How could they know which questions the teacher marked?|computer → data → code → ai → ml → model → language → source → retrieve → chunks → vector → embed → store → search → large → bit → tokens → context → networks → attention → transform → train → weights → generate|3 / 22 / 3 / 13 / 3 / 3|—|No. Check the date and teacher. If current evidence is missing, say what you cannot establish.|
|#lesson/deployment|cloud|How does a project on your desk reach other people?|computer → data → code → net → server → cloud → bit → chip → memory → os|3 / 8 / 3 / 5 / 3 / 3|—|Only when that change reaches the version people use.|
|#lesson/docker|cloud|How can two classrooms run the same quiz with the right tools?|computer → data → code → bit → chip → memory → os → net → server → cloud → box|3 / 9 / 3 / 4 / 3 / 3|—|No. A running copy and the template used to start it are different things.|
|#lesson/git|engineering|How can two writers try endings without losing the original?|computer → data → code → folder → net → server → project|3 / 5 / 3 / 4 / 3 / 3|—|Someone may need to decide how to combine the two edits.|
|#lesson/encryption|security|How can you send a private note across a shared route?|computer → data → code → net → server → bit|3 / 4 / 3 / 4 / 3 / 3|—|Not necessarily. Delivery information can remain visible.|
|#lesson/authentication|security|How does a school check that an account belongs to you?|computer → data → code → net → server → bit|3 / 4 / 3 / 4 / 3 / 3|—|No. A second decision checks what you are allowed to see.|
|#lesson/typescript|software|What if a shop mistakes a number for a piece of writing?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|No. A price can be a number and still be wrong.|
|#lesson/javascript|software|What makes a web page respond to a tap?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|The weather button may depend on a distant computer.|
|#lesson/python|software|How can a computer rename a hundred photos for you?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|The program needs a rule to avoid overwriting a file.|
|#lesson/java|software|How can two different computers follow the same library rules?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|No. The computer needs a compatible reader and any other required tools.|
|#lesson/llm|ai|How can a computer continue “After the rain, the sky…” in several sensible ways?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 5 / 3 / 3|—|No. A likely continuation can be false. Check names, dates and claims against a source.|
|#lesson/ai-agents|ai|Can a helper check your calendar before suggesting a meeting?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 5 / 3 / 3|—|No. Booking is a separate action requiring permission.|
|#lesson/cloud-computing|cloud|Can you use a computer in another building from home?|computer → data → code → net → server → cloud → bit → chip → memory → os|3 / 8 / 3 / 5 / 3 / 3|—|No. Being unable to reach a copy is different from losing it.|
|#lesson/operating-systems|hardware|How can one device play a song while you draw?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 5 / 3 / 3|—|The manager can grant access to one file and protect another.|
|#lesson/iot|emerging|How can a plant pot tell you when it needs water?|computer → data → code → bit → chip → net|3 / 4 / 3 / 5 / 3 / 3|—|Check the reading time before acting.|
|#lesson/blockchain|emerging|How could several people notice a changed notebook page?|computer → data → code → bit → chip → net|3 / 4 / 3 / 5 / 3 / 3|—|No. A group can preserve an inaccurate report.|
|#lesson/semiconductor|hardware|How can a material sometimes let electricity through?|computer → data → bit → power → code → chip|3 / 4 / 3 / 4 / 3 / 3|—|No. It describes a missing electron in a place one could occupy.|
|#lesson/router|web|Who chooses the next road for a message?|computer → data → code → net → server|3 / 3 / 3 / 4 / 3 / 3|—|Usually each router makes its own next-step decision.|
|#lesson/switch|web|How does a message reach the right desk in a room?|computer → data → code → net → server|3 / 3 / 3 / 4 / 3 / 3|—|It may send copies to several eligible ports until it knows more.|
|#lesson/tcp|web|How can missing pages arrive in the right order?|computer → data → code → net → server|3 / 3 / 3 / 4 / 3 / 3|—|Yes. Delivery to the program can wait until the gap is filled.|
|#lesson/website|web|How does an address turn into a page of pictures?|computer → data → code → net → server → program|3 / 4 / 3 / 5 / 3 / 3|—|Yes. Those files can arrive separately or fail independently.|
|#lesson/firewall|web|How can a gate let one message through but block another?|computer → data → code → net → server|3 / 3 / 3 / 4 / 3 / 3|—|No. Matching an allowed route does not prove the contents are safe.|
|#lesson/scheduling|hardware|How do two jobs take turns on one worker?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 4 / 3 / 3|—|No. Its saved place lets it continue.|
|#lesson/virtual-memory|hardware|Why can two apps use the same locker number safely?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 4 / 3 / 3|—|No. The system can often supply a valid missing page and retry.|
|#lesson/memory-management|hardware|How does a computer keep two jobs from using the same space accidentally?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 4 / 3 / 3|—|No. A reservation and actual use can happen at different times.|
|#lesson/file-systems|hardware|How can a name lead to a picture on a drive?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 4 / 3 / 3|—|No. The name and picture contents are separate.|
|#lesson/system-calls|hardware|How does an app ask for a protected file?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 4 / 3 / 3|—|Yes. A valid request may lack permission.|
|#lesson/interpreter|software|How can a program follow a recipe step by step?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 4 / 3 / 3|—|You see the earlier value because the addition has not happened yet.|
|#lesson/transformer|ai|In “The cup fell and it broke”, what does “it” refer to?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform|3 / 13 / 3 / 5 / 3 / 3|—|A causal model hides later positions so it cannot copy the answer.|
|#lesson/training|ai|How can repeated practice improve guesses?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|3 / 15 / 3 / 4 / 3 / 3|—|Yes. That is why a separate test matters.|
|#lesson/inference|ai|Can a learned rule answer a question it has never seen?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 4 / 3 / 3|—|It becomes 11. The input changed but the rule stayed fixed.|
|#lesson/backpropagation|ai|Which earlier dial contributed to a wrong final answer?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|3 / 15 / 3 / 4 / 3 / 3|—|No. A separate update uses that information to change it.|
|#lesson/attention|ai|Which earlier words help explain a new word?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform|3 / 13 / 3 / 4 / 3 / 3|—|Their combined share must fall.|
|#lesson/ai|ai|How might a computer sort pet photos without anyone naming each new picture?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Yes. A confident guess is still a guess.|
|#lesson/quantum|emerging|How can repeating the same preparation give different answers?|computer → data → bit → quantum|3 / 2 / 3 / 4 / 3 / 3|—|No. Small groups of trials can differ from the long-run pattern.|
|#lesson/networks|web|Can two devices share a worksheet without reaching the outside world?|computer → data → code → net → server|3 / 3 / 3 / 4 / 3 / 3|—|No. The local connection can carry the job.|
|#lesson/video|web|How can a film begin before the whole file arrives?|computer → data → code → net → server → bit → chip → memory → graphics|3 / 7 / 3 / 7 / 3 / 3|—|When the waiting supply runs out and the next piece is missing.|
|#lesson/assistant|ai|What happens between asking a question and seeing a reply?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 7 / 3 / 3|—|No. Finding a source is a separate operation.|
|#lesson/game|hardware|How does a tap make a car turn on screen?|computer → data → code → bit → chip → memory → graphics → program|3 / 6 / 3 / 6 / 3 / 3|—|The old picture stays visible until the display receives another one.|
|#lesson/machine-learning|ai|How many loaves should we bake?|computer → data → code → ai → ml → model → predict|3 / 5 / 3 / 5 / 3 / 3|—|A new holiday may break the pattern.|
|#lesson/supervised-learning|ai|Which letters are junk?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Wrong marks teach the wrong lesson.|
|#lesson/unsupervised-learning|ai|Which shoppers buy similar things?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Similar baskets need not mean similar people.|
|#lesson/semi-supervised-learning|ai|Can ten named flowers help sort a hundred?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|A new species may get a familiar name by mistake.|
|#lesson/self-supervised-learning|ai|Can a book set its own quiz?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Several guesses may fit even if only one was printed.|
|#lesson/reinforcement-learning|ai|How could a toy learn a maze?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Rewarding steps alone could encourage endless walking.|
|#lesson/online-learning|ai|How can a shop adapt day by day?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|One festival can distort the next guess.|
|#lesson/active-learning|ai|Which photo should we ask a teacher to name?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Only asking about blurry photos may waste the teacher’s time.|
|#lesson/transfer-learning|ai|Can practice spotting cats help with leaves?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Practice with sounds may transfer less well to shapes.|
|#lesson/federated-learning|ai|Can phones learn together without sharing typed messages?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Changes can still reveal clues about private messages.|
|#lesson/continual-learning|ai|Can a camera learn new signs without forgetting old ones?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Testing only new signs hides forgetting.|
|#lesson/linear-regression|ai|How much might a larger flat cost?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Two streets can have very different prices for the same size.|
|#lesson/logistic-regression|ai|How likely is this message to be junk?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Changing the cutoff changes which messages get blocked.|
|#lesson/polynomial-regression|ai|Do hotter days always sell more ice cream?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|The curve may bend wildly beyond temperatures we saw.|
|#lesson/decision-trees|ai|Will my parcel arrive today?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|A wrong first turn can send every later question off track.|
|#lesson/random-forest|ai|Can many different sets of questions improve a guess?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|Identical trees tend to repeat the same mistake.|
|#lesson/support-vector-machines|ai|Can we sort seeds by length and width?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Overlapping groups make a clean dividing line impossible.|
|#lesson/k-nearest-neighbors|ai|What might this house sell for?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Distant homes may be poor guides even at the same size.|
|#lesson/naive-bayes|ai|Does “free prize” suggest junk mail?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Words that often travel together can count the same clue twice.|
|#lesson/k-means-clustering|ai|Where should three delivery teams work?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|A river can make a nearby stop hard to reach.|
|#lesson/hierarchical-clustering|ai|Can we group songs at different scales?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|An early bad join can persist.|
|#lesson/dbscan|ai|Which pickup spots are truly busy?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|One crowd rule may miss smaller gatherings.|
|#lesson/principal-component-analysis|ai|Can one measurement summarize several body sizes?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Small differences can still matter for fitting shoes.|
|#lesson/gaussian-mixture-models|ai|Can a plant height fit two groups?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Height alone may never identify the species.|
|#lesson/isolation-forest|ai|Which payment looks unusual?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|A rare birthday purchase may be perfectly honest.|
|#lesson/hidden-markov-models|ai|Can umbrellas tell us about unseen weather?|computer → data → code → ai → ml → model → predict → vector|3 / 6 / 3 / 5 / 3 / 3|—|Sun umbrellas can mislead a rain detector.|
|#lesson/gradient-boosting|ai|How can a second guess repair a first one?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|Too many corrections can chase accidents in the examples.|
|#lesson/adaboost|ai|Which letters need more practice?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|A wrongly marked example may attract too much effort.|
|#lesson/xgboost|ai|What if an order is missing a detail?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|Blanks from a new cause can follow the wrong branch.|
|#lesson/lightgbm|ai|Can a shop examine fewer possible price splits?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|Grouping can hide tiny price differences.|
|#lesson/catboost|ai|How can a product name help predict returns?|computer → data → code → ai → ml → model → predict → tree|3 / 6 / 3 / 5 / 3 / 3|—|Using an order’s own answer as a clue would be cheating.|
|#lesson/deep-learning|ai|How might a machine recognize a face?|computer → data → code → ai → ml → model → networks → predict|3 / 6 / 3 / 5 / 3 / 3|—|Lighting changes can hide learned clues.|
|#lesson/multilayer-perceptron|ai|Is a motor acting strangely?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|A missing measurement can spoil the estimate.|
|#lesson/convolutional-neural-network|ai|Where are the spots on this leaf?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|A patterned background can fool the detector.|
|#lesson/recurrent-neural-network|ai|Will the next hour be warmer?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|Early readings can fade from the summary.|
|#lesson/long-short-term-memory|ai|Which name started this long sentence?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|A poor choice can discard the name.|
|#lesson/gated-recurrent-unit|ai|Should a sudden reading replace our old estimate?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|Ignoring new readings can hide real change.|
|#lesson/autoencoders|ai|What survives squeezing a picture into a few numbers?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|Small details can vanish.|
|#lesson/variational-autoencoders|ai|Can we draw variations of a familiar shape?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|Similar drawings can look blurred together.|
|#lesson/generative-adversarial-networks|ai|Can a picture maker improve by facing a judge?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|A maker can learn to repeat one convincing picture.|
|#lesson/diffusion-models|ai|Can practice clearing speckles help create pictures?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|A clear image can still show something that never happened.|
|#lesson/graph-neural-networks|ai|How does a dot learn about its neighbours?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|One round alone cannot carry news across a long chain.|
|#lesson/mixture-of-experts|ai|Must every helper work on every word?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|Repeatedly choosing one helper can create a queue.|
|#lesson/state-space-models|ai|Can we track a sound without keeping every earlier reading?|computer → data → code → ai → ml → model → predict → networks → vector|3 / 7 / 3 / 5 / 3 / 3|—|A small summary may lose a detail needed later.|
|#lesson/gpt|ai|Can a writing assistant describe a chart?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Check the actual scale before trusting any number.|
|#lesson/claude|ai|Can a helper compare two scanned notices?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A faint date may be read incorrectly.|
|#lesson/gemini|ai|Which moment in a clip shows rain?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A brief event can be missed.|
|#lesson/grok|ai|Will a text continuer always follow a request?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Practice continuing writing alone does not guarantee instruction following.|
|#lesson/llama|ai|Could you run a writing helper on your own equipment?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A larger version may not fit.|
|#lesson/mistral|ai|How could we test a compact text continuer?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A short test does not establish long story quality.|
|#lesson/mixtral|ai|Can a writer use only some of its helpers per word?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Unused helpers may still occupy storage.|
|#lesson/deepseek|ai|How might a large writer divide work?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A convincing calculation still needs checking.|
|#lesson/qwen|ai|Can the same writer handle two languages?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Success in one language does not establish success in another.|
|#lesson/gemma|ai|Can a smaller helper read a picture?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Tiny print may be missed.|
|#lesson/phi|ai|Can a compact helper finish a short note?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A short reply can still contain errors.|
|#lesson/bert|ai|Does “bank” mean land or money?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A description alone does not write a conversation.|
|#lesson/roberta|ai|Can changing hidden words improve reading practice?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Guessing missing words is different from writing a long reply.|
|#lesson/t5|ai|Can many jobs use the same writing format?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|A summary can omit a vital exception.|
|#lesson/falcon|ai|What follows a news headline?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|The continuation is no evidence the event happened.|
|#lesson/clip|ai|Which caption matches a photograph?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Even the closest caption can be wrong if all choices are bad.|
|#lesson/whisper|ai|What did someone say in a recording?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|3 / 18 / 3 / 5 / 3 / 3|—|Background noise can change a name.|
|#lesson/classical-ai|ai|Which board move avoids a loss?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Looking only one move ahead can miss a trap.|
|#lesson/natural-language-processing|ai|Which letters ask for a refund?|computer → data → code → ai → ml → model → language → vector → embed → networks|3 / 8 / 3 / 5 / 3 / 3|—|“No refund needed” contains the same key word.|
|#lesson/computer-vision|ai|How could a camera count bicycles?|computer → data → code → ai → ml → model → networks → vector|3 / 6 / 3 / 5 / 3 / 3|—|An object behind a wall may be missed.|
|#lesson/generative-ai|ai|Can a machine draft a new invitation?|computer → data → code → ai → ml → model → language → vector → embed → networks|3 / 8 / 3 / 5 / 3 / 3|—|A missing date may be invented.|
|#lesson/small-language-models|ai|Can a phone suggest a reply on its own?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 5 / 3 / 3|—|Smaller size alone does not guarantee speed.|
|#lesson/vision-language-models|ai|What colour is the cup on the left?|computer → data → code → ai → ml → model → language → vector → embed → networks|3 / 8 / 3 / 5 / 3 / 3|—|Swapping left and right changes the correct answer.|
|#lesson/multimodal-ai|ai|Who spoke in a film clip?|computer → data → code → ai → ml → model → language → vector → embed → networks|3 / 8 / 3 / 5 / 3 / 3|—|Sound played late may point to the wrong person.|
|#lesson/speech-recognition|ai|Can a machine take dictation?|computer → data → code → ai → ml → model → networks → vector|3 / 6 / 3 / 5 / 3 / 3|—|Two speakers at once can obscure words.|
|#lesson/text-to-speech|ai|Can a screen read a story aloud?|computer → data → code → ai → ml → model → networks → vector|3 / 6 / 3 / 5 / 3 / 3|—|“Read” can sound different in past and present tense.|
|#lesson/image-generation|ai|Can words become a new picture?|computer → data → code → ai → ml → model → networks → vector|3 / 6 / 3 / 5 / 3 / 3|—|The right style does not guarantee the right number of objects.|
|#lesson/video-generation|ai|Can a drawing appear to move?|computer → data → code → ai → ml → model → networks → vector|3 / 6 / 3 / 5 / 3 / 3|—|An object can change shape unexpectedly.|
|#lesson/audio-generation|ai|Can a description become a door slam?|computer → data → code → ai → ml → model → networks → vector|3 / 6 / 3 / 5 / 3 / 3|—|A realistic sound need never have been recorded in that room.|
|#lesson/robotics|emerging|How does a moving toy avoid a wall?|computer → data → code → bit → chip → ai|3 / 4 / 3 / 5 / 3 / 3|—|A covered sensor can miss the wall.|
|#lesson/recommendation-systems|ai|What should I watch next?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Shared accounts can mix several people’s tastes.|
|#lesson/agentic-ai|ai|How could a helper plan a trip?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 5 / 3 / 3|—|A plan is not a confirmed booking.|
|#lesson/knowledge-graphs|ai|Which continent contains Paris in France?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Picking a different Paris can change the answer.|
|#lesson/embedding-models|ai|Which caption sounds closest to this photo?|computer → data → code → ai → ml → model → vector → embed → store|3 / 7 / 3 / 5 / 3 / 3|—|Unrelated measurement systems cannot be directly compared.|
|#lesson/fine-tuning|ai|Can a writer learn our letter style?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|3 / 15 / 3 / 5 / 3 / 3|—|Practising only one style may weaken others.|
|#lesson/quantization|ai|Can fewer digits save space?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|3 / 15 / 3 / 5 / 3 / 3|—|Close numbers can become identical.|
|#lesson/knowledge-distillation|ai|Can a smaller learner copy a teacher’s choices?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|3 / 15 / 3 / 5 / 3 / 3|—|The learner can copy mistakes too.|
|#lesson/ai-evaluation|ai|How do we know practice helped?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Reusing practice questions rewards memorization.|
|#lesson/mlops|ai|Which change broke yesterday’s predictions?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Missing records make a bad change hard to trace.|
|#lesson/llmops|ai|Why did the same question get a worse reply?|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|3 / 19 / 3 / 5 / 3 / 3|—|Changing the writer and notes together hides the cause.|
|#lesson/ai-safety-and-alignment|ai|Will a helper protect private information?|computer → data → code → ai → program|3 / 3 / 3 / 5 / 3 / 3|—|Blocking every question also blocks useful help.|
|#lesson/postgresql|data|Can we enrol a student in a course that does not exist?|computer → data → code → store → net → server|3 / 4 / 3 / 5 / 3 / 3|—|Without a checking rule a link can lead nowhere.|
|#lesson/mysql|data|Can two buyers take the last shirt?|computer → data → code → store → net → server|3 / 4 / 3 / 5 / 3 / 3|—|Separate unchecked changes can oversell.|
|#lesson/mongodb|data|How do we store different details for books and shoes?|computer → data → code → store → net → server|3 / 4 / 3 / 5 / 3 / 3|—|Inconsistent names can make items hard to find.|
|#lesson/redis|data|Can we avoid looking up a price twice?|computer → data → code → store → net → server|3 / 4 / 3 / 5 / 3 / 3|—|An old copy may miss a sale.|
|#lesson/sqlite|data|Can my notes work without internet?|computer → data → code → store → net → server|3 / 4 / 3 / 5 / 3 / 3|—|A local file alone cannot update another phone.|
|#lesson/instruction-sets|hardware|Can every chip read the same commands?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Another chip may give the number a different meaning.|
|#lesson/threads|hardware|Can a page respond while a picture arrives?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Two workers editing one value can disagree.|
|#lesson/clock-speed|hardware|Do more ticks always finish a job sooner?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Waiting for data can waste ticks.|
|#lesson/processor-families|hardware|Which laptop will finish my job faster?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A brand alone cannot predict speed.|
|#lesson/chip-fabrication|hardware|How do millions of switches fit on a chip?|computer → data → bit → power → code → chip|3 / 4 / 3 / 5 / 3 / 3|—|A tiny defect can break a path.|
|#lesson/data-structures|software|Which print job goes first?|computer → data → code → program|3 / 2 / 3 / 5 / 3 / 3|—|An urgent job waits too unless the rule changes.|
|#lesson/algorithms|software|Can I find a book without checking every shelf?|computer → data → code → program|3 / 2 / 3 / 5 / 3 / 3|—|Unsorted shelves break this shortcut.|
|#lesson/mobile-apps|web|What happens to a note typed underground?|computer → data → code → net → server → program|3 / 4 / 3 / 5 / 3 / 3|—|Another copy may have changed meanwhile.|
|#lesson/distributed-systems|cloud|How does a busy shop share work?|computer → data → code → net → server → cloud → bit → chip → memory → os|3 / 8 / 3 / 5 / 3 / 3|—|Two machines can temporarily disagree about stock.|
|#lesson/devops|engineering|How can we change an app safely?|computer → data → code → program → net → server|3 / 4 / 3 / 5 / 3 / 3|—|Tests can miss situations seen by real users.|
|#lesson/virtual-machines|hardware|Can one machine act like two?|computer → data → code → bit → chip → memory → os|3 / 5 / 3 / 5 / 3 / 3|—|Both still depend on the same physical machine.|
|#lesson/embedded-systems|hardware|How does a heater know when to stop?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A broken reader can report the wrong temperature.|
|#lesson/data-engineering|data|Can we add sales from different shops?|computer → data → code → store → ai → ml → model → predict|3 / 6 / 3 / 5 / 3 / 3|—|Counting the same receipt twice inflates sales.|
|#lesson/data-science|data|Did a discount really help?|computer → data → code → store → ai → ml → model → predict|3 / 6 / 3 / 5 / 3 / 3|—|A holiday can also increase sales.|
|#lesson/high-performance-computing|hardware|Can many computers predict weather together?|computer → data → code → bit → chip → memory → graphics → program|3 / 6 / 3 / 5 / 3 / 3|—|Slow sharing can cancel the benefit of extra workers.|
|#lesson/cuda|hardware|How can a program ask a graphics chip to brighten a million dots?|computer → data → code → bit → chip → memory → graphics → program|3 / 6 / 3 / 5 / 3 / 3|—|No. Setup and moving the data may take longer than the addition.|
|#lesson/kubernetes|cloud|How can a website keep three copies working when one stops?|computer → data → code → bit → chip → memory → os → net → server → cloud → box|3 / 9 / 3 / 5 / 3 / 3|—|No. Important data needs storage that outlives that copy.|
|#lesson/computer-fundamentals|hardware|How does a calculator turn two taps and a plus sign into a total?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|The computer can follow a rule perfectly even when you typed the wrong number. Check both the input and the rule.|
|#lesson/instructions|hardware|How does a processor know whether to add or subtract?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|One line of Python may cause many machine instructions to run. The processor does not read Python words directly.|
|#lesson/input-output|hardware|Why can a touchscreen do two jobs at once?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A working display can still have a broken touch sensor. Try a physical keyboard to test a different input path.|
|#lesson/bits|hardware|How much can one on or off switch remember?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Without the seating rule, 10 could also mean the number two written in binary. The pattern alone cannot tell you its meaning.|
|#lesson/bytes|hardware|How can eight switches store a score of 65?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|There are 256 patterns because zero counts. A character can occupy more than one byte depending on the text encoding.|
|#lesson/hexadecimal|hardware|Why does a colour code contain letters like FF?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|In the web colour #FF0000, three pairs describe red, green and blue. FF means 255 for red. The other two channels are zero.|
|#lesson/files|hardware|Why can you reopen a note after restarting your laptop?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Renaming pets.txt to pets.png changes its name. It does not create the image data a picture viewer expects.|
|#lesson/folders|hardware|How can two assignments both be named notes.txt?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A relative path depends on your starting folder. From inside Maths, asking for Maths/notes.txt looks for a second Maths folder.|
|#lesson/32-bit|hardware|Where does the four gigabyte figure for 32-bit addresses come from?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|This is the size of a simple address space. The operating system may reserve some of it. Installed memory and space available to one program are different quantities.|
|#lesson/64-bit|hardware|Does a 64-bit laptop finish every job twice as fast?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Real processors and operating systems commonly support fewer than 64 usable address bits. Wider addresses do not install extra RAM.|
|#lesson/windows|hardware|Why can you keep editing notes while a download runs?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A busy processor, low memory or a blocked application can still cause delays. Check the actual resource usage before changing operating systems.|
|#lesson/kernels|hardware|Why does a music player need help reading a file?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A missing permission can prevent reading even if the player knows the exact location of the file.|
|#lesson/processes|hardware|Why can two copies of the same program do different jobs?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A window is not necessarily a process. One process can manage many windows, and a browser can use many processes.|
|#lesson/drivers|hardware|How does a print button move paper?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A successful submission confirms a job was accepted. It does not guarantee that paper came out.|
|#lesson/macos|hardware|How does a Mac decide whether to open a downloaded app?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|A successful check does not guarantee an application is harmless. Review the source and the permissions it actually needs.|
|#lesson/dual-boot|hardware|How can one laptop start either Windows or Fedora?|computer → data → code → bit → chip → memory → power|3 / 5 / 3 / 5 / 3 / 3|—|Both systems can depend on shared startup files. Changes to storage or boot settings can affect access to both systems.|
|#lesson/software-architecture|software|Why can a shop still accept orders when its email service stops?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 5 / 3 / 3|—|Retrying the same work can send duplicate emails. Use a stable receipt identifier and a delivery service that can recognize repeats.|
|#lesson/desktop-applications|software|What happens when you open a text editor and save a note?|computer → data → code → program → bit → chip → memory|3 / 5 / 3 / 5 / 3 / 3|—|An application may appear to save while a background write is still in progress. Check the reported result before closing.|
|#lesson/web-application|web|How does your class portal remember you after login?|computer → data → code → net → server|3 / 3 / 3 / 5 / 3 / 3|—|Hiding a button does not protect a record. The server must check access for the request itself.|
|#lesson/gui|web|Why does a button sometimes freeze during a long calculation?|computer → data → code → net → server|3 / 3 / 3 / 5 / 3 / 3|—|Many toolkits require the interface thread to update visible widgets. A worker should send results through the toolkit’s supported mechanism.|
|#lesson/terminal|software|How can you open a folder without touching a mouse?|computer → data → code → folder|3 / 2 / 3 / 5 / 3 / 3|—|Windows Terminal can host both CMD and PowerShell. Their words and rules differ. Changing window colours will not change the language.|
|#lesson/shell|software|Who decides what the word “list” means?|computer → data → code → folder → prompt → bit → chip → memory → os|3 / 7 / 3 / 5 / 3 / 3|—|Built-ins belong to the shell. Installing Bash does not install every command. An alias, a short alternative name, may hide an installed program.|
|#lesson/cli|software|How can one line do the work of several clicks?|computer → data → code → folder → prompt → bit → chip → memory → os|3 / 7 / 3 / 5 / 3 / 3|—|Options belong to individual tools. CMD dir /a and Bash with ls -a express a similar request using different rules.|
|#lesson/shell-scripting|software|Could you repeat a job tomorrow without retyping it?|computer → data → code → folder → prompt → bit → chip → memory → os|3 / 7 / 3 / 5 / 3 / 3|—|Review scripts before running them. They can change real files with your permissions. Root on Linux and elevated administrators on Windows can change much more.|
|#lesson/powershell|software|What if the list on screen kept its columns when passed along?|computer → data → code → folder → prompt → bit → chip → memory → os|3 / 7 / 3 / 5 / 3 / 3|—|Ordinary external tools often send text instead. PowerShell 7 also runs outside Windows, but not every module or service command travels with it.|
|#lesson/linux|hardware|Why can two computers running Linux use different install commands?|computer → data → code → bit → chip → memory → os → folder → prompt|3 / 7 / 3 / 5 / 3 / 3|—|A tool available on one machine might be optional on another. Arch uses pacman. Linux Mint commonly uses APT. A shell alone cannot change the distribution.|
|#lesson/wsl|hardware|Can you use Linux while your Windows apps stay open?|computer → data → code → bit → chip → memory → os → folder → prompt|3 / 7 / 3 / 5 / 3 / 3|—|Dual boot runs one system at a time. A conventional virtual machine offers more separate configuration. Docker packages applications and can use WSL 2 underneath. Removing a distribution can destroy its data.|
|#lesson/package-managers|software|How do we add a calendar without building one ourselves?|computer → data → code → folder → prompt → package → program|3 / 5 / 3 / 5 / 3 / 3|—|Package names can be misleading. Check the publisher and installation scripts. A vulnerability report finds known issues but cannot prove safety.|
|#lesson/npm|software|What happens after you download a website project that lacks its tools?|computer → data → code → folder → prompt → package → program|3 / 5 / 3 / 5 / 3 / 3|—|A missing script means no dev action was defined. npm run lists scripts. npm ci needs a matching lockfile and replaces node_modules. Installing untrusted packages can run code.|
|#lesson/pip|software|Why can Python say a package is missing just after you installed it?|computer → data → code → folder → prompt → package → program|3 / 5 / 3 / 5 / 3 / 3|—|Activation is optional if you name the interpreter directly. deactivate leaves that shell setup. A package may need another Python version or a build tool.|
|#lesson/node-js|web|Can JavaScript run without opening a browser?|computer → data → code → folder → prompt → package → program|3 / 5 / 3 / 5 / 3 / 3|—|A browser provides page controls absent in ordinary Node scripts. Bun and Deno are other runtimes with different compatibility and permissions.|
|#lesson/docker-compose|cloud|How can a website and its database start together?|computer → data → code → bit → chip → memory → os → net → server → cloud → box|3 / 9 / 3 / 5 / 3 / 3|—|Starting a database process does not mean it is ready to answer. Use a readiness check and retry failed connections.|
|#lesson/environment-variables|cloud|How does a program know which folder to search?|computer → data → code → folder → prompt → bit → chip → memory → os|3 / 7 / 3 / 5 / 3 / 3|—|A name can point to the wrong version. Check the path before changing permissions. Do not print private settings in shared logs.|
|#lesson/github|engineering|Can two classmates improve the same project without losing each other’s work?|computer → data → code → folder → net → server → project|3 / 5 / 3 / 5 / 3 / 3|—|A commit alone does not upload anything. For private access use authorized credentials such as an SSH key pair or a limited personal access token. Never share the private part.|
|#lesson/open-source|engineering|Can I sell an app even if others can read its instructions?|computer → data → code → folder → net → server → project|3 / 5 / 3 / 5 / 3 / 3|—|Visible source alone grants no general right to redistribute. Free of charge describes price, not your rights.|
|#lesson/unit-testing|engineering|How can you catch a broken discount rule before opening the shop?|computer → data → code → folder → net → server → project|3 / 5 / 3 / 5 / 3 / 3|—|A passing calculation does not show the checkout actually calls it. An integration test checks connected parts.|
|#lesson/monitoring|cloud|How do we find out that a website is slowing down?|computer → data → code → net → server → cloud → bit → chip → memory → os|3 / 8 / 3 / 5 / 3 / 3|—|Averages can hide a few very slow visits. Avoid logging passwords or personal messages.|

# Cortex • Educational coverage

18 December 2026. Per-row structural checks A introduction present, B exact-name entry, C title present, D linked targets, E named captions, F core explanation fields, G scene mapping, H example present, J limitation present, K valid quiz key, N catalogue membership. These checks do not certify comprehension. I accuracy and L accessibility need separate review. M branding is checked file by file. Evidence: tests/education.mjs and tests/validate.mjs.

{"pass":3087,"fail":[],"skipped":0,"lessons":210,"steps":1015,"records":144,"families":17,"unpublished":361,"models":23}

|Domain|Topic|Subtopics|Original barrier or parent|New bridge or method|Structural checks|Remaining|
|---|---|---|---|---|---|---|
|hardware|Laptop|Power request → Sequence the rails → First instruction → Prepare memory → Find the loader → Load the kernel → Hand over control → Start the interface → Ready to sign in|standby power|Even while the screen is dark, a tiny controller can listen for the power key. It turns on supply paths called rails. Startup instructions check the parts, then a loader brings the system’s main program into working memory.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|CPU|Fetch → Read → Decode → Execute → Write back|cache miss|Try 2 + 3. Fetch means find that instruction. Decode means recognize “add”. Two tiny storage slots supply 2 and 3. The calculation circuit produces 5 and saves it in another slot.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Motherboard|Request → Transfer → Consume → Present|storage controller|Open a photo. A storage controller, a circuit that manages the drive, moves its bytes into working memory. The processor reads them and graphics hardware prepares the image.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Keyboard|Press → Contact → Detect|scanning matrix|Imagine keys at row 2, columns 1 and 2. Pressing A connects one row to one column. The keyboard checks the grid and sends a code. Your typing settings turn that code into a letter.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|GPU|Input → Parallel work → Output|pixel and lane|A pixel is one tiny coloured square. A lane is a place to do one calculation. Eight lanes can colour eight independent squares per round. For 96 squares, count twelve rounds.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|RAM|Select → Write → Read → Return|bank and row|Think of a drawer cabinet. A bank is a group of drawers. A row holds many tiny stored values. A read circuit detects a weak electrical difference to tell 0 from 1 and restores the values.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|SSD|Request → Locate → Sense → Deliver|threshold voltage|Your drawing becomes numbered pieces. The drive maps those numbers to groups of cells called pages. Stored charge changes the voltage needed for a cell to conduct. Reading that difference reveals the saved pattern.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Battery|Discharge → Combine → Supply|cell arrangement|The cells work together at the same time. The steps separate their roles. Voltage is the electrical push between two points. Current flows through a complete path.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Cooling|Generate → Conduct → Move air|thermal interface|Heat crosses a thin material filling the gap between the chip and metal fins. Air carries heat away. If heat builds up, the chip can slow down to protect itself.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|CPU cores|Fetch → Run → Parallel task → Save|independence|Two photos can be edited separately. But if you crop one photo and then sharpen the cropped result, the second job must wait. More workers cannot remove that dependency.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|ALU|Operand A → Operand B → Add → Output|operand|An operand is a number you start with. Add 1 and 1 in binary. The ones place becomes 0 and a carry puts 1 in the twos place. The result 10 means two.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Registers|Read → Combine → Write|register versus arithmetic circuit|Slot A keeps 2 and slot B keeps 3. Both feed a separate arithmetic circuit. That circuit adds them. Slot C holds 5. The storage slots do not add.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Cache|Check L1 → Check L2 → Check L3 → Refill|L1 and L2|Look for book 7 on your desk, then a shelf, then in the library. These are like fast storage levels L1, L2 and L3. Stop when found. A nearby copy can save the next trip.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Transistor|Apply voltage → Form a channel → Connect → Conduct|electric field|In this switch a control called the gate creates an electrical influence through an insulating layer. It attracts mobile charges that open a path between two other contacts.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Logic gates|Read A → Read B → Combine → Observe|AND versus other rules|Try 0 and 1. AND gives 0 because only one switch is on. OR would give 1 because one switch is enough.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Binary|Eights → Fours → Twos → Ones|place value|From right to left, double the number of counters each light represents. One, two, four, eight. Switching on four and one gives five. A small ₂ marks base two.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|Programming languages|Source code → Language tool → Runtime → CPU|runtime|A person writes “add 2 and 3” using exact rules. A translator or reader processes it. A runtime supplies the tools needed while it runs. The processor carries out the tiny operations.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|Compiler|Source → Parse → Transform → Target code|syntax and parsing|Read 2 + 3 as three pieces. Parsing checks how they fit together. The compiler can translate that expression to an add operation or work out 5 in advance.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Internet|Device → Router → Networks → Server → Response|network hop|Your photo travels in small addressed bundles called packets. Each stop, called a hop, passes them toward the next network. A working Wi-Fi link alone cannot guarantee delivery beyond your home.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|DNS|Domain name → Resolver → DNS servers → Address|resolver and cache|A resolver is the lookup helper. It can ask other computers for the address and save a copy with an expiry time. Visiting again before expiry can skip the longer search.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|API|Frontend → API request → Backend → Database → Response|endpoint|Your weather app asks the weather service for Hyderabad. The endpoint is the address for that particular operation. The reply might say 27°C or “city not found”. These are examples.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Frontend|User → Browser → API → Render|rendering|Tap a counter to change 2 to 3. The browser redraws the number. That is rendering. A weather button may also need a remote reply before it redraws.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Backend|Request → Validation → Logic → Storage → Response|validation|Two people request seat 7. A server checks that the request is allowed and reserves the seat in one protected operation. The next request sees that the seat has gone.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|data|Database|Query → Engine → Storage / index → Result|index|A row is one book’s record. A column is one kind of detail, like title. An index maps book numbers to records so looking up 42 can skip checking every title.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Neural network|Input → Hidden layer → Next layer → Output|weight and bias|Follow one unit first. Input 2 times weight 0.5 plus an extra amount called bias, initially zero, gives 1. A layer is a group of units. The calculator demonstrates only one.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Embeddings|Input → Model → Vector space → Similarity|learned representation|Imagine cat at (1,1), kitten at (1,2) and bus at (9,8). Nearby points suggest a connection. A trained system learns coordinates from examples. These invented points illustrate distance only.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Vector database|Store → Query → Search → Retrieve|similarity metric|A vector is a list of numbers. Put a question at position 4 on a toy line. Passage A is at 5 and B at 9. A is closer by this rule. Actual search can compare many dimensions.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|RAG|Documents → Read text → Chunks → Encode → Index → Question → Query vector → Compare → Retrieve → Prompt → Language model → Answer → Sources|cosine similarity|AI means software that can recognize patterns or produce text. A large language model (LLM) predicts pieces of text. Retrieval finds notes, augmentation adds them to the question, and generation writes an answer. This lab shows a quotation in place of a writer.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|cloud|Deployment|Source code → Build → Test → Host → User|commit and build|A saved file stays on your computer. A commit records a version. A build prepares files for use. A host makes the checked copy reachable from a second device.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|cloud|Docker|Application → Image → Runtime → Containers|image versus running instance|A Docker image is a packed template. Start it twice to get two running copies called containers. They share the host’s core operating software, called a kernel. Stopping one leaves the template intact.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|engineering|Git|Initial commit → Branch → Changes → Merge|branch pointer|Save “She went home.” On a branch, a name tracking a separate line of edits, change home to school. The main version keeps home until you combine the changes.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|security|Encryption|Plaintext → Encrypt → Ciphertext → Decrypt|XOR|XOR means keep a bit when the mask is 0 and flip it when the mask is 1. Flip 0 to 1 and flip it again to recover 0. This fixed mask is a teaching trick and offers no real protection.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|security|Authentication|User → Credential → Verify → Session|session|After sign-in a session lets the service recognize later visits for a limited time. It can expire. Proving who you are still does not give permission to view another student’s marks.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|TypeScript|TypeScript source → Type check → JavaScript → Runtime|type|A type describes what kind of value you have. A number 12 can be added to 3 to make 15. Text “12” joined with “3” makes “123”. The checker can warn before this mix-up.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|JavaScript|User event → JavaScript → API request → Render|event handler|A tap is an event. A handler is a piece of the program that responds. It can update a local count immediately or request tomorrow’s weather from another computer.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|Python|Python source → Language tool → Runtime → Output|implementation|Take two photos named trip and park. A program can apply the same naming rule to both, producing 01-trip and 02-park. Python software reads and runs that rule.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|Java|Java source → Compiler → Virtual machine → CPU|bytecode|A compiler turns your library rule into bytecode, instructions for a software reader called the Java Virtual Machine. Compatible readers on different computers can run that rule.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|LLM|Text input → Tokens → Model layers → Generation → Output|token ID|Try “The sky is …”. A model might choose blue or dark. A token is a word or piece of a word represented by a number. Each new choice changes the clues for the next one.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|AI agents|Goal → Model → Tool call → Observation → Decision|tool call|A model can suggest checking a calendar. The surrounding program checks access and asks the calendar for free times. Reading availability gives no permission to book an appointment.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|cloud|Cloud computing|Client → Network → Server → Storage → Response|remote persistence|A remote computer is a machine somewhere else. Uploading a file sends it a copy. Disconnecting can make that copy unreachable while the original remains on your device.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Operating systems|Application → OS services → Kernel → Hardware → Result|kernel|An app asks to read a photo. The kernel, the trusted part of the operating system, checks access before providing the file. Denial protects other people’s work.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|emerging|IoT|Sensor → Controller → Network → Cloud service → Dashboard|controller|A sensor measures soil moisture. A small computer reads the number. If it falls below a chosen limit, an app can remind you to check the pot. Check the time of the reading too.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|emerging|Blockchain|Proposed record → Validation → Block → Agreement → Ledger|consensus and hash|A hash is a short calculated fingerprint. Editing an old page changes its fingerprint and breaks the next page’s reference. Agreement rules decide which history participants accept.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Semiconductor physics|Lattice → Carriers → Doping → Field|mobile hole|A missing electron leaves a vacancy called a hole. As nearby electrons fill the gap, the vacancy appears to move. Adding selected atoms changes how many charges can move.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Router|Packet → Lookup → Next hop → Forward|network prefix|Imagine roads labelled 1–99 and 40–49. For house 42 the narrower matching range wins. Routers compare matching starting bits of an address in a similar way.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Network switch|Frame → Learn → Lookup → Forward|frame and forwarding table|A frame is a local delivery envelope. A port is a cable connection here. When A speaks, the switch learns A’s port. Later messages for A can go there directly.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|TCP|SYN → SYN + ACK → ACK → Data|SYN and ACK|SYN starts a connection and shares a starting number. ACK acknowledges receipt. Picture “Can we talk?”, “Yes, can you hear me?” and “Yes”. Later numbers let the receiver notice missing pieces.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Website|URL → DNS → Connection → Request → Render|TCP, TLS and QUIC|A browser reads the web address, finds the server and sets up protected communication. It requests the page, collects pictures and draws them. The protocol names describe different rules for these jobs.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Firewall|Packet → Rule → Decision → Result|port|A network port is a numbered service entrance. This invented rule lets messages addressed to 443 pass and drops 80. Permission to pass does not prove the message is trustworthy.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Scheduling|Ready queue → Run A → Switch → Run B|saved state|Pause task A after counting to 3. Let B run. Save where each stopped so A can resume at 4. Switching takes time too.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Virtual memory|Address → Translate → Page fault → Retry|page fault|A program’s address is like a locker number on a private map. A page is a group of addresses. If a valid page is absent the system can supply space and retry. An illegal request is different.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Memory management|Request → Reserve → Touch → Free|allocator|Reserve lockers 1 to 3. Put a book in the first. Release the lockers when finished. An allocator keeps track of space. A reservation need not occupy physical space immediately.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|File systems|Path → Lookup → Read → Return|metadata|A folder entry points toward information about a file. These details are metadata. They help locate the groups of stored bytes that the photo viewer needs.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|System calls|User space → Enter kernel → Check → Return|privileged mode|User space is where ordinary apps run. Kernel space is where trusted system code runs. A system call carries a request across that boundary and returns a result or refusal.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|software|Interpreter|Source → Bytecode → Dispatch → Execute|dispatch|Start at zero. Read “add 2”, then “add 3”, then “show”. The total moves from 0 to 2 to 5. Dispatch means choosing which action the current instruction needs.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Transformer|Tokens → Scores → Attention → Layers → Prediction|query, key and causal mask|In “Mira opened the box because it was heavy”, the word “it” probably points to the box. Attention lets word pieces borrow clues from other pieces. A causal mask hides future pieces while predicting.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Training|Example → Prediction → Loss → Update|half squared loss|A guess of 1 misses a target of 4 by 3. Squaring that miss gives 9. This example halves it to 4.5. The loss measures error. A gradient shows which direction changes it.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Inference|Input → Parameters → Predict → Output|fixed parameters|A learned rule might double a number and add one. An input of 3 becomes 7. Change the input to 4 and get 9. The rule remains the same.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Backpropagation|Forward → Derivative → Chain rule → Gradient|derivative|If turning a dial changes the answer, it can also change the error. A derivative measures that sensitivity. The chain rule combines sensitivities along a path. Updating the dial is a separate step.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Attention|Query → Keys → Weights → Values|softmax|A query describes what is sought. Keys help decide which pieces match. Values carry their information. Softmax turns match scores into shares that add up to one.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Artificial intelligence|Examples → Training → New photo → Prediction → Review|classification score|A classifier chooses among named groups. A score shows how strongly a model favours a group. It can strongly favour “dog” for a cat. Test it with examples it has never seen.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|emerging|Quantum computing|Prepare → Rotate → Measure → Repeat|sine squared and degrees|At zero degrees the example gives 0 each time. At 90 degrees either answer is equally likely. Repeating the experiment means preparing the state again before each measurement.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Computer networks|Sender → Address → Switch → Receiver|frame and switch|Your worksheet travels in local envelopes called frames. A switch forwards them toward the printer. A different printer on the same network does not need to print a copy.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|web|Streaming a video|Browser → DNS → Network → Nearby server → Buffer → Decode → Playback|compressed segment|A buffer is a queue of future pictures and sound. Compression packs them into fewer bytes. Decoding turns those bytes back into playable material. If the queue empties the video pauses.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Asking an AI assistant|Input → Network → Server → Tokens → Model → Generate → Display|tokenization|Ask “Why rain?” The app sends the question, the service divides it into pieces, and a model predicts reply pieces. The app combines those pieces into text on screen.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|hardware|Launching a game|Storage → RAM → CPU → Graphics memory → GPU → Display|textures and shared memory|Steer left. The processor updates the car’s position. A texture is a picture applied to a shape. Graphics hardware uses shapes and textures to draw the next frame.|Pass|Bridge added. Recheck glossary and transfer with learners.|
|ai|Machine learning|Problem → Input → Method → Result → Check|ai|A shop wants to know how much bread to bake tomorrow. Instead of giving a computer every rule, show it earlier days and how much sold. The rule it learns is called a model.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Supervised learning|Problem → Input → Method → Result → Check|ai|Guess each label, compare with the known answer and adjust the rule to reduce errors on many examples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Unsupervised learning|Problem → Input → Method → Result → Check|ai|Compare baskets by what they contain. A clustering method groups similar baskets.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Semi-supervised learning|Problem → Input → Method → Result → Check|ai|Train a first classifier, then cautiously reuse confident predictions on other photos as temporary labels.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Self-supervised learning|Problem → Input → Method → Result → Check|ai|Use the visible words to predict the missing one, then check against the original.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Reinforcement learning|Problem → Input → Method → Result → Check|ai|Try an action, observe the new position and receive a reward. Improve the rule for choosing actions to increase long-run reward.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Online learning|Problem → Input → Method → Result → Check|ai|Update the existing rule one example or batch at a time instead of restarting training.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Active learning|Problem → Input → Method → Result → Check|ai|Choose informative examples such as uncertain cases, ask the person, then train again.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Transfer learning|Problem → Input → Method → Result → Check|ai|Keep early shape detectors and adjust later layers on leaf examples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Federated learning|Problem → Input → Method → Result → Check|ai|Each phone adjusts a shared model locally. A coordinator combines updates and sends back revised settings.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Continual learning|Problem → Input → Method → Result → Check|ai|Mix selected past examples with new ones during updates and retest earlier signs.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Linear regression|Problem → Input → Method → Result → Check|machine-learning|Put one dot on a graph per house. Move right for a larger house and up for a higher price. A straight line through the general trend lets you estimate the price at another size.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Logistic regression|Problem → Input → Method → Result → Check|machine-learning|A message can be spam or wanted. Count clues, such as repeated offers. A rule gives each clue a weight, adds the results and turns that total into a score from zero to one.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Polynomial regression|Problem → Input → Method → Result → Check|machine-learning|Add squared or higher powers of temperature as inputs to a linear fit.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Decision trees|Problem → Input → Method → Result → Check|machine-learning|Think of a guessing game. Each question sends you along one branch. When there are no more questions the final box gives a prediction. The computer learns useful questions from old examples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Random forest|Problem → Input → Method → Result → Check|machine-learning|A decision tree is a chain of questions. Imagine several judges using different questions about the same delivery. A forest combines their estimates instead of relying on one judge.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Support vector machines (SVM)|Problem → Input → Method → Result → Check|machine-learning|Draw a line between two groups of dots. Of the lines that separate them, prefer one that leaves room on both sides. The closest dots help decide where the line goes.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|K-nearest neighbors (KNN)|Problem → Input → Method → Result → Check|machine-learning|Find nearby houses that already have prices. Here nearby means similar on the measurements you chose. The letter k tells you how many examples get a vote.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Naive Bayes|Problem → Input → Method → Result → Check|machine-learning|Combine the starting frequency of each class with how likely its words are in that class. Treat words as independent once the class is known.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|K-means clustering|Problem → Input → Method → Result → Check|machine-learning|Imagine moving two pickup points to serve a street. Each home chooses its nearest point. Each point moves to the average position of its homes. Repeat and watch the groups settle.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Hierarchical clustering|Problem → Input → Method → Result → Check|machine-learning|Start each track alone. Repeatedly join the nearest groups using a chosen rule for group distance.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|DBSCAN|Problem → Input → Method → Result → Check|machine-learning|Density-based spatial clustering of applications with noise counts nearby points inside a chosen radius and connects dense neighbourhoods.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Principal component analysis (PCA)|Problem → Input → Method → Result → Check|machine-learning|Measuring height and arm span gives two clues that often change together. A new measuring direction can capture much of that shared variation in one number.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Gaussian mixture models (GMM)|Problem → Input → Method → Result → Check|machine-learning|Fit several bell-shaped distributions. Alternate estimating membership shares and updating each group’s centre, spread and weight.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Isolation forest|Problem → Input → Method → Result → Check|machine-learning|Repeatedly pick a random measurement and split point. Rare combinations often need fewer splits to isolate.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Hidden Markov models (HMM)|Problem → Input → Method → Result → Check|machine-learning|Describe transitions between weather states and how often each state produces umbrellas. Combine evidence across days.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Gradient boosting|Problem → Input → Method → Result → Check|decision-trees|Start with a rough price. If a house worth 100 was estimated at 80, the remaining error is 20. Learn to correct a portion of the error, then try again.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|AdaBoost|Problem → Input → Method → Result → Check|decision-trees|Adaptive boosting increases the relative influence of missed examples before fitting the next weak classifier.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|XGBoost|Problem → Input → Method → Result → Check|decision-trees|Extreme Gradient Boosting scores candidate splits using loss derivatives and a penalty for complex trees. It learns a default path for missing values.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|LightGBM|Problem → Input → Method → Result → Check|decision-trees|Light Gradient Boosting Machine groups values into bins and grows a leaf with a large improvement first.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|CatBoost|Problem → Input → Method → Result → Check|decision-trees|Categorical boosting can compute category statistics using earlier examples in a permutation to reduce leakage of the answer.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Deep learning|Problem → Input → Method → Result → Check|neural-network|Pass input numbers through layers of adjustable calculations. Train by measuring errors and updating the settings.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Multilayer perceptron (MLP)|Problem → Input → Method → Result → Check|neural-network|In each fully connected layer, weighted sums pass through nonlinear functions so the next layer can combine patterns.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|CNN|Problem → Input → Method → Result → Check|neural-network|Slide a shared grid of weights across the pixels. Combine detected edges into shapes in later layers.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|RNN|Problem → Input → Method → Result → Check|neural-network|Update a hidden summary using its previous value and the next reading. Reuse the same rule at each hour.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Long short-term memory (LSTM)|Problem → Input → Method → Result → Check|neural-network|Learn gates controlling what enters, stays in and leaves a memory cell. These are numerical controls, not physical doors.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Gated recurrent unit (GRU)|Problem → Input → Method → Result → Check|neural-network|Reset and update gates mix earlier state with candidate information without a separate LSTM-style cell.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Autoencoders|Problem → Input → Method → Result → Check|neural-network|An encoder turns pixels into a code. A decoder rebuilds the picture. Training reduces reconstruction error.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Variational autoencoders (VAE)|Problem → Input → Method → Result → Check|neural-network|Predict a distribution of possible codes, sample one and decode it. Balance reconstruction with keeping distributions near a chosen prior.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Generative adversarial networks (GAN)|Problem → Input → Method → Result → Check|neural-network|A generator makes images. A discriminator learns to distinguish them from real ones. Feedback helps improve the generator.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Diffusion models|Problem → Input → Method → Result → Check|neural-network|Train a network to predict noise or an equivalent target at different noise levels. At generation, take successive steps toward a structured sample.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Graph neural networks (GNN)|Problem → Input → Method → Result → Check|neural-network|Each atom gathers messages from neighbours and updates its representation. Combine atom information for the molecule.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Mixture of experts (MoE)|Problem → Input → Method → Result → Check|neural-network|A learned router assigns scores and selects a few subnetworks. Their outputs are combined using routing weights.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|State space models (SSM)|Problem → Input → Method → Result → Check|neural-network|A recurrence updates state from previous state and present input. Selective designs such as Mamba adjust updates based on content.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|GPT|Question → Input → Model → Output → Check|llm|OpenAI developed this family. GPT-3 → GPT-4 → GPT-4o.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Claude|Question → Input → Model → Output → Check|llm|Anthropic developed this family. Claude 2 → Claude 3.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Gemini|Question → Input → Model → Output → Check|llm|Google DeepMind developed this family. Gemini 1.0 → 1.5.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Grok|Question → Input → Model → Output → Check|llm|xAI developed this family. Grok-1 → later Grok assistants.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Llama|Question → Input → Model → Output → Check|llm|Meta developed this family. Llama 2 → 3 → 3.1.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Mistral|Question → Input → Model → Output → Check|llm|Mistral AI developed this family. 7B base → Instruct variants.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Mixtral|Question → Input → Model → Output → Check|llm|Mistral AI developed this family. 8×7B → 8×22B.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|DeepSeek|Question → Input → Model → Output → Check|llm|DeepSeek-AI developed this family. V2 → V3.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Qwen|Question → Input → Model → Output → Check|llm|Alibaba Qwen team developed this family. Qwen → Qwen2 → 2.5.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Gemma|Question → Input → Model → Output → Check|llm|Google developed this family. Gemma → Gemma 2 → Gemma 3.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Phi|Question → Input → Model → Output → Check|llm|Microsoft developed this family. Phi-2 → Phi-3.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|BERT|Question → Input → Model → Output → Check|llm|Google researchers developed this family. BERT Base and Large → adapted task models.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|RoBERTa|Question → Input → Model → Output → Check|llm|Facebook AI and University of Washington developed this family. BERT → RoBERTa Base and Large.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|T5|Question → Input → Model → Output → Check|llm|Google Research developed this family. T5 → later instruction variants such as FLAN-T5.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Falcon|Question → Input → Model → Output → Check|llm|Technology Innovation Institute developed this family. Falcon 7B and 40B → later series.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|CLIP|Question → Input → Model → Output → Check|llm|OpenAI developed this family. Original paired encoders → later contrastive variants.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Whisper|Question → Input → Model → Output → Check|llm|OpenAI developed this family. Original models → large-v2 and large-v3.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Classical AI|Problem → Input → Method → Result → Check|ai|Search possible moves while discarding illegal states.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|NLP|Problem → Input → Method → Result → Check|ai|Separate the words or smaller pieces and classify the request using examples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Computer vision|Problem → Input → Method → Result → Check|ai|Extract visual patterns and predict regions around objects.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Generative AI|Problem → Input → Method → Result → Check|ai|Generate successive pieces of text or refine a noisy representation.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Small language models (SLM)|Problem → Input → Method → Result → Check|ai|Use a relatively small set of learned numbers to predict text.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Vision language models (VLM)|Problem → Input → Method → Result → Check|ai|Connect visual features to representations the language system can use.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Multimodal AI|Problem → Input → Method → Result → Check|ai|Align representations across input types and combine relevant clues.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Speech recognition|Problem → Input → Method → Result → Check|ai|Measure changes in sound and decode likely word pieces.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Text-to-speech (TTS)|Problem → Input → Method → Result → Check|ai|Predict pronunciations and timing, then synthesize sound samples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Image generation|Problem → Input → Method → Result → Check|ai|A diffusion system repeatedly refines the pattern using clues from the description.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Video generation|Problem → Input → Method → Result → Check|ai|Model appearance and changes across neighbouring frames together.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Audio generation|Problem → Input → Method → Result → Check|ai|Predict a sound representation over time and decode it into samples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|emerging|Robotics|Problem → Input → Method → Result → Check|ai|A robot connects sensing to action. A sensor measures what is nearby, a controller decides what should happen and a motor turns electrical energy into motion.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Recommendation systems|Problem → Input → Method → Result → Check|ai|Score candidate items by similarity or learned preference, then order them.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Agentic AI|Problem → Input → Method → Result → Check|ai|Plan steps, call permitted tools and check results before acting further.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Knowledge graphs|Problem → Input → Method → Result → Check|ai|Connect named items with typed arrows and follow compatible relations.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Embedding models|Problem → Input → Method → Result → Check|ai|Encode items into numerical lists trained so related pairs score highly.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Fine-tuning|Problem → Input → Method → Result → Check|ai|Update some or all learned numbers using the new examples.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Quantization|Problem → Input → Method → Result → Check|ai|Imagine a ruler marked only in whole centimetres. It needs fewer possible readings than a fine ruler, but two slightly different lengths can look the same. A model can store its learned numbers in fewer levels too.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|Knowledge distillation|Problem → Input → Method → Result → Check|ai|Train a student to approximate the teacher’s output distribution.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|AI evaluation|Problem → Input → Method → Result → Check|ai|Compare predictions with a baseline and examine different error types.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|MLOps|Problem → Input → Method → Result → Check|ai|Machine learning operations links repeatable training, release checks and monitoring.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|LLMOps|Problem → Input → Method → Result → Check|ai|Language model operations repeats cases after each change and checks cost and source support.|Pass|Shared process illustration. Needs individual visual and depth review.|
|ai|AI safety and alignment|Problem → Input → Method → Result → Check|ai|Test outcomes, constrain permissions and collect correction feedback.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|PostgreSQL|Problem → Input → Method → Result → Check|database|Tables use identifying keys to connect related rows. A transaction can apply several edits together.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|MySQL|Problem → Input → Method → Result → Check|database|The InnoDB storage engine can group stock and order changes in a transaction.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|MongoDB|Problem → Input → Method → Result → Check|database|Store each as a document. Index fields used for frequent lookups.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|Redis|Problem → Input → Method → Result → Check|database|Keep values in memory and optionally expire copies after a time limit.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|SQLite|Problem → Input → Method → Result → Check|database|An embedded engine runs SQL queries against a local database file.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Instruction sets (ISA)|Problem → Input → Method → Result → Check|cpu|An instruction set architecture specifies operations and visible effects. Different internal designs can implement the same rules.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Threads|Problem → Input → Method → Result → Check|cpu|A scheduler assigns runnable streams of instructions to hardware execution contexts.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Clock speed|Problem → Input → Method → Result → Check|cpu|Gigahertz counts billions of cycles per second. Different instructions may take different time and overlap.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Processor families|Problem → Input → Method → Result → Check|cpu|Separate product line, generation, tier and suffix. Check the exact part’s core layout, power range and supported memory.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Chip fabrication|Problem → Input → Method → Result → Check|cpu|Repeated patterning, material deposition and removal form switches and metal connections. Test and package working dies.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Data structures|Problem → Input → Method → Result → Check|programming-languages|Imagine books in a stack and people waiting in a line. Both store things in order, but the item that comes out first is different.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Algorithms|Problem → Input → Method → Result → Check|programming-languages|A recipe tells you which action to take next. An algorithm is a precise method for solving a kind of problem, such as finding a name in a sorted list.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Mobile apps|Problem → Input → Method → Result → Check|programming-languages|An app is a program for a job like taking notes. A phone may lose its connection halfway through that job. Keeping a local copy lets you continue and send the change later.|Pass|Shared process illustration. Needs individual visual and depth review.|
|cloud|Distributed systems|Problem → Input → Method → Result → Check|programming-languages|One computer can become busy or stop responding. Several computers can cooperate on one service. Their hardest job is agreeing about changes when messages arrive late.|Pass|Shared process illustration. Needs individual visual and depth review.|
|engineering|DevOps|Problem → Input → Method → Result → Check|programming-languages|A program can work on its author’s computer and fail for everyone else. Development and operations teams share tests and release tools so a change can be checked, observed and reversed.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Virtual machines|Problem → Input → Method → Result → Check|programming-languages|A single computer can give another operating system a set of pretend devices. Real hardware still does the work. The guest sees a computer of its own.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Embedded systems|Problem → Input → Method → Result → Check|programming-languages|A washing machine needs a small computer devoted to reading switches and controlling parts. Embedded means the computer sits inside a larger device.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|Data engineering|Problem → Input → Method → Result → Check|programming-languages|If one shop reports kilograms and another reports grams, adding the numbers gives the wrong total. Data engineering turns separate records into a dependable shared collection.|Pass|Shared process illustration. Needs individual visual and depth review.|
|data|Data science|Problem → Input → Method → Result → Check|programming-languages|Suppose sales rise after a discount. Was the discount responsible, or was it a holiday? Data science uses recorded evidence to separate possible answers and say how uncertain they are.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|High-performance computing (HPC)|Problem → Input → Method → Result → Check|programming-languages|Picture dividing a map among many people. Each can work on one region but neighbours must exchange information about shared edges.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|CUDA|Problem → Input → Method → Result → Check|gpu|The main processor starts a kernel, a short program on the graphics chip. Many workers called threads run it on different dots. Threads form blocks that can share nearby memory. Blocks together form a grid.|Pass|Shared process illustration. Needs individual visual and depth review.|
|cloud|Kubernetes|Problem → Input → Method → Result → Check|docker|A controller compares the plan with what exists. Through a ReplicaSet, which maintains the count, it requests a missing Pod. A Pod holds one or more containers that run together. A scheduler chooses a computer and its local helper starts the containers.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Computer fundamentals|Problem → Input → Method → Result → Check|cpu|The app recognizes two numbers and an addition request. Its instructions tell the processor, the part that carries out the work, to add them.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Instructions|Problem → Input → Method → Result → Check|cpu|The processor reads a command. One part identifies the operation, such as Add. Other parts identify which registers to use and where to put the answer.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Input/output|Problem → Input → Method → Result → Check|cpu|The operating system passes a touch event to the app. The app checks which button covers that position and prepares a new picture.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Bits|Problem → Input → Method → Result → Check|binary|For two seats the possible patterns are 00, 01, 10 and 11. Read the left digit as seat one.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Bytes|Problem → Input → Method → Result → Check|binary|Count only the places marked 1. The second place contributes 64 and the last contributes 1.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Hexadecimal|Problem → Input → Method → Result → Check|binary|The left group is 8 + 4 + 2 + 1, which is 15 or F. The right group is zero. Write F0.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Files|Problem → Input → Method → Result → Check|file-systems|The editor converts letters to numbers using a rule called an encoding. In UTF-8 the three letters become bytes 67, 65 and 84.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Folders|Problem → Input → Method → Result → Check|file-systems|A path gives directions. Starting in Study, follow Maths/notes.txt by entering Maths and looking up notes.txt there.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|32-bit|Problem → Input → Method → Result → Check|ram|Each extra bit doubles the label count. With 32 bits there are 4,294,967,296 labels.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|64-bit|Problem → Input → Method → Result → Check|ram|A flat 32-bit address space covers only 4 GiB. A suitable 64-bit system can give the program enough different addresses to map the whole image.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Windows|Problem → Input → Method → Result → Check|operating-systems|The kernel, the central part of the system, schedules small units of work called threads. While the browser waits for data, another thread can handle typing.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Kernels|Problem → Input → Method → Result → Check|operating-systems|A system call asks the kernel for data. It checks access, consults memory for a saved copy and requests storage work if needed.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Processes|Problem → Input → Method → Result → Check|operating-systems|The operating system keeps separate virtual memory spaces. Each copy can store its own number even if both use the same program instructions.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Drivers|Problem → Input → Method → Result → Check|operating-systems|The printing system and driver prepare data the printer understands. The connection transports that data to the device.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|macOS|Problem → Input → Method → Result → Check|operating-systems|Gatekeeper can check the developer signature and whether Apple has checked the app for known malicious content. System policy and the source affect these checks.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Dual boot|Problem → Input → Method → Result → Check|operating-systems|The selected loader starts the chosen system’s kernel. That kernel takes control of memory and devices.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Software architecture|Problem → Input → Method → Result → Check|programming-languages|A background worker reads pending receipts and sends each one. A queue holds work until a worker can take it.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Desktop applications|Problem → Input → Method → Result → Check|programming-languages|A window toolkit shows the writing area. The editor handles keystrokes and keeps a working copy in memory.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Web application|Problem → Input → Method → Result → Check|programming-languages|The server verifies your identity and creates a session. A session connects later requests to the signed-in account.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|GUI|Problem → Input → Method → Result → Check|programming-languages|The interface thread takes the event, runs its handler and requests a redraw. A slow handler can delay later events.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Terminal|Problem → Input → Method → Result → Check|operating-systems|The terminal passes your line to a shell, the program that interprets it. PowerShell asks for its current folder and sends a result back for display.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Shell|Problem → Input → Method → Result → Check|operating-systems|Bash runs cd itself so its own working folder changes. For a separate program such as git, the shell can search the folders listed in PATH and ask the operating system to start it.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|CLI|Problem → Input → Method → Result → Check|operating-systems|The shell groups the words. The program matches supplied arguments to its expected slots, called parameters. A flag switches something on. Other options take values.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Shell scripting|Problem → Input → Method → Result → Check|operating-systems|The chosen shell reads its own grammar. Variables hold values. A condition chooses a path and a loop repeats an action. Quote paths with spaces so they stay together.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|PowerShell|Problem → Input → Method → Result → Check|operating-systems|A pipeline can send these cards to Select-Object Name. The next command reads a named property without guessing where a printed column starts.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Linux|Problem → Input → Method → Result → Check|operating-systems|A shell such as Bash asks the system to run a program. Many familiar tools come from GNU, a free software project. POSIX describes shared rules that help tools work across systems.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|WSL|Problem → Input → Method → Result → Check|operating-systems|WSL 1 translates Linux system calls. WSL 2 uses a real Linux kernel in a managed lightweight virtual machine. Virtualization lets another system share the physical computer’s resources.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Package managers|Problem → Input → Method → Result → Check|programming-languages|A resolver chooses versions satisfying the different requests. An installer fetches them from configured sources. A lockfile records specific choices so another computer can repeat them.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|npm|Problem → Input → Method → Result → Check|programming-languages|npm install checks requested versions and a compatible package-lock.json, resolves dependencies and may download missing packages. It usually creates node_modules and may update the lockfile.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|pip|Problem → Input → Method → Result → Check|programming-languages|Activate with source .venv/bin/activate in Bash, .venv\Scripts\activate.bat in CMD or .\.venv\Scripts\Activate.ps1 in PowerShell. Activation changes which program the shell finds first.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Node.js|Problem → Input → Method → Result → Check|javascript|Node loads the file and its imports, then a JavaScript engine executes the instructions. A runtime can arrange to resume work after a file arrives.|Pass|Shared process illustration. Needs individual visual and depth review.|
|cloud|Docker Compose|Problem → Input → Method → Result → Check|docker|docker compose up asks the container engine to create or reuse the network and start the services. On the shared network the web program can use the database service name.|Pass|Shared process illustration. Needs individual visual and depth review.|
|cloud|Environment variables|Problem → Input → Method → Result → Check|docker|For an external program it can search PATH in order. An executable is a file the system can start. Linux normally separates entries with colons and Windows with semicolons.|Pass|Shared process illustration. Needs individual visual and depth review.|
|engineering|GitHub|Problem → Input → Method → Result → Check|git|Push shares commits with a remote repository. Open a pull request to propose merging changes. A reviewer checks the differences. Conflicting edits need a human decision.|Pass|Shared process illustration. Needs individual visual and depth review.|
|engineering|Open source|Problem → Input → Method → Result → Check|git|Check whether notices, source or particular terms must accompany your distribution. Also inspect borrowed parts with separate licenses.|Pass|Shared process illustration. Needs individual visual and depth review.|
|engineering|Unit testing|Problem → Input → Method → Result → Check|git|Run just the calculation. An assertion compares the returned value with 90 and reports a mismatch.|Pass|Shared process illustration. Needs individual visual and depth review.|
|cloud|Monitoring|Problem → Input → Method → Result → Check|deployment|A log records an event. A trace connects the steps of one request. Follow its timing from the page to the database and back.|Pass|Shared process illustration. Needs individual visual and depth review.|

## Current gaps by domain

### Computing & Hardware

ROM · HDD · CPU generations · x86 · ARM · Intel HX · RTX · NPU · BIOS · UEFI · Buses · Integrated circuits · Microprocessors · Microcontrollers · Sensors · Hypervisors · Emulation

### Programming & Software

C · C++ · Rust · Go · Kotlin · Swift · PHP · C# · SQL · Machine code · Assembly · Bytecode · Runtime · JIT · Garbage collection · OOP · Functional programming · Procedural programming · IDE · VS Code · Debugger · SDK · Libraries · Frameworks · Dependencies · Modules · Packages · Requirements · Design patterns · Debugging · Refactoring · Documentation · Technical debt

### Internet & Web

ISP · Packets · Routing · IP address · Bandwidth · Latency · UDP · HTTP · HTTPS · Ports · Sockets · VPN · Proxy · NAT · OSI model · Browser · Domain name · URL · Rendering · Cookies · Sessions · HTML · CSS · React · Vue · Angular · Next.js · DOM · State management · Responsive design · Server · Business logic · FastAPI · Django · Flask · Express · Spring Boot · REST · GraphQL · RPC · gRPC · WebSockets · Webhooks · JSON · Request · Response · Endpoint · Status codes · API keys · Browser extensions · Web scraping · Local storage · Service workers · Caching · PWA · Developer tools · Flutter · React Native · APK · App distribution · Electron · Tauri · CLI

### Data & Databases

SQL · NoSQL · Supabase · Tables · Schemas · Queries · Joins · Indexing · Normalization · Transactions · ACID · CRUD · Backups · Replication · Sharding · Migrations · Data integrity · ETL · ELT · Data pipelines · Data warehouses · Data lakes · Streaming · Batch processing · Search engine · Crawling · Ranking · Information retrieval · Elasticsearch · Semantic search · Data cleaning · Dashboards · Financial dashboards · Visualization · Statistics · NumPy · Pandas · Matplotlib

### Artificial Intelligence

Datasets · Features · Labels · Classification · Regression · Clustering · Activation functions · Speech generation · Hallucinations · Tokens · Tokenization · Context windows · Parameters · Temperature · Document ingestion · Chunking · Embedding model · Retrieval · Reranking · Generation · Tool calling · Planning · Agent memory · Multi-agent systems · Automation · MCP · Ollama · Model weights · GGUF · VRAM · Local inference · Speech AI · PyTorch · TensorFlow · Hugging Face · AI APIs · LangChain · Codex · Claude Code · Antigravity · Agent workflows · Permissions · Context management · Model deployment · Evaluation · Model monitoring · Drift · GPU computing · OCR

### Cloud & Infrastructure

AWS · Azure · GCP · IaaS · PaaS · SaaS · Data centers · Web hosting · VPS · Dedicated servers · Serverless · Self-hosting · Development · Staging · Production · Builds · Vercel · Rollbacks · Container images · Containers · Registries · Volumes · Pods · Clusters · Nodes · Service discovery · DevOps · CI/CD · GitHub Actions · Infrastructure as code · Terraform · Load balancing · CDN · Caching · Message queues · Microservices · Event-driven architecture · Logs · Metrics · Tracing · Uptime · Scaling · Fault tolerance · Disaster recovery

### Cybersecurity

Hashing · Digital signatures · Certificates · TLS · Password hashing · Sessions · JWT · OAuth · MFA · SSO · Authorization · RBAC · Permissions · RLS · Access control · SQL injection · XSS · CSRF · HTTPS · Input validation · OWASP · Firewalls · VPN · IDS · IPS · Zero trust · Threat modeling · Vulnerability management · Incident response · Ethical hacking · CTFs · Data protection · Tracking · Cookies · Consent · Secure storage

### Professional Engineering

Repositories · Commits · Branches · Merge conflicts · Pull requests · Releases · Integration testing · End-to-end testing · Regression testing · Load testing · Mocking · Issues · Code review · Agile · Scrum · System design · Scalability · Reliability · Availability · Consistency · Monoliths · Microservices · Wireframes · Prototypes · Accessibility · Design systems · Usability · Lazy loading · Compression · Optimization · Profiling · Caching · Cron jobs · Scripts · Workflow engines · Task scheduling · RPA

### Emerging Technologies

Distributed ledgers · Consensus · Wallets · Smart contracts · MQTT · Arduino · Raspberry Pi · Edge computing · Actuators · Controllers · ROS · Perception · Autonomous systems · Game engines · Physics engines · Rendering · Shaders · Multiplayer architecture · 3D models · Meshes · Textures · Lighting · Rasterization · Ray tracing · WebGL · WebGPU · AR · VR · Spatial computing · Tracking · Mixed reality · Wi-Fi · Bluetooth · Fiber optics · 4G · 5G · Satellite communication · Qubits · Superposition · Quantum gates · Responsible AI · Digital rights · Sustainability · Software licensing

## Source registry

- Machine learning (ML) — https://scikit-learn.org/stable/user_guide.html
- Supervised learning — https://scikit-learn.org/stable/user_guide.html
- Unsupervised learning — https://scikit-learn.org/stable/user_guide.html
- Semi-supervised learning — https://scikit-learn.org/stable/user_guide.html
- Self-supervised learning — https://scikit-learn.org/stable/user_guide.html
- Reinforcement learning — https://scikit-learn.org/stable/user_guide.html
- Online learning — https://scikit-learn.org/stable/user_guide.html
- Active learning — https://scikit-learn.org/stable/user_guide.html
- Transfer learning — https://scikit-learn.org/stable/user_guide.html
- Federated learning — https://arxiv.org/abs/1912.04977
- Continual learning — https://scikit-learn.org/stable/user_guide.html
- Linear regression — https://scikit-learn.org/stable/user_guide.html
- Logistic regression — https://scikit-learn.org/stable/user_guide.html
- Polynomial regression — https://scikit-learn.org/stable/user_guide.html
- Decision trees — https://scikit-learn.org/stable/user_guide.html
- Random forest — https://scikit-learn.org/stable/user_guide.html
- Support vector machines (SVM) — https://scikit-learn.org/stable/user_guide.html
- K-nearest neighbors (KNN) — https://scikit-learn.org/stable/user_guide.html
- Naive Bayes — https://scikit-learn.org/stable/user_guide.html
- K-means clustering — https://scikit-learn.org/stable/user_guide.html
- Hierarchical clustering — https://scikit-learn.org/stable/user_guide.html
- DBSCAN — https://scikit-learn.org/stable/user_guide.html
- Principal component analysis (PCA) — https://scikit-learn.org/stable/user_guide.html
- Gaussian mixture models (GMM) — https://scikit-learn.org/stable/user_guide.html
- Isolation forest — https://scikit-learn.org/stable/user_guide.html
- Hidden Markov models (HMM) — https://scikit-learn.org/stable/user_guide.html
- Gradient boosting — https://scikit-learn.org/stable/user_guide.html
- AdaBoost — https://scikit-learn.org/stable/user_guide.html
- XGBoost — https://arxiv.org/abs/1603.02754
- LightGBM — https://lightgbm.readthedocs.io/en/latest/Features.html
- CatBoost — https://arxiv.org/abs/1706.09516
- Deep learning — https://d2l.ai/
- Multilayer perceptron (MLP) — https://d2l.ai/
- Convolutional neural network (CNN) — https://d2l.ai/
- Recurrent neural network (RNN) — https://d2l.ai/
- Long short-term memory (LSTM) — https://d2l.ai/
- Gated recurrent unit (GRU) — https://d2l.ai/
- Autoencoders — https://d2l.ai/
- Variational autoencoders (VAE) — https://d2l.ai/
- Generative adversarial networks (GAN) — https://d2l.ai/
- Diffusion models — https://d2l.ai/
- Graph neural networks (GNN) — https://d2l.ai/
- Mixture of experts (MoE) — https://arxiv.org/abs/2401.04088
- State space models (SSM) — https://arxiv.org/abs/2312.00752
- GPT — https://developers.openai.com/api/docs/models/gpt-4o
- Claude — https://www.anthropic.com/news/claude-3-family
- Gemini — https://arxiv.org/abs/2403.05530
- Grok — https://x.ai/news/grok-os
- Llama — https://ai.meta.com/blog/meta-llama-3-1
- Mistral — https://mistral.ai/news/announcing-mistral-7b/
- Mixtral — https://arxiv.org/abs/2401.04088
- DeepSeek — https://arxiv.org/abs/2412.19437
- Qwen — https://qwenlm.github.io/blog/qwen2.5/
- Gemma — https://ai.google.dev/gemma/docs/core/model_card_3
- Phi — https://arxiv.org/abs/2404.14219
- BERT — https://arxiv.org/abs/1810.04805
- RoBERTa — https://arxiv.org/abs/1907.11692
- T5 — https://arxiv.org/abs/1910.10683
- Falcon — https://huggingface.co/tiiuae/falcon-7b
- CLIP — https://arxiv.org/abs/2103.00020
- Whisper — https://arxiv.org/abs/2212.04356
- Classical AI — https://d2l.ai/
- Natural language processing (NLP) — https://d2l.ai/
- Computer vision — https://d2l.ai/
- Generative AI — https://d2l.ai/
- Small language models (SLM) — https://arxiv.org/abs/2404.14219
- Vision language models (VLM) — https://ai.google.dev/gemma/docs/core/model_card_3
- Multimodal AI — https://arxiv.org/abs/2403.05530
- Speech recognition — https://arxiv.org/abs/2212.04356
- Text-to-speech (TTS) — https://d2l.ai/
- Image generation — https://d2l.ai/
- Video generation — https://d2l.ai/
- Audio generation — https://d2l.ai/
- Robotics — https://d2l.ai/
- Recommendation systems — https://d2l.ai/
- Agentic AI — https://d2l.ai/
- Knowledge graphs — https://d2l.ai/
- Embedding models — https://arxiv.org/abs/2103.00020
- Fine-tuning — https://d2l.ai/
- Quantization — https://pytorch.org/blog/introduction-to-quantization-on-pytorch/
- Knowledge distillation — https://d2l.ai/
- AI evaluation — https://scikit-learn.org/stable/user_guide.html
- MLOps — https://d2l.ai/
- LLMOps — https://d2l.ai/
- AI safety and alignment — https://d2l.ai/
- PostgreSQL — https://www.postgresql.org/docs/current/tutorial.html
- MySQL — https://dev.mysql.com/doc/refman/26.10/en/innodb-multi-versioning.html
- MongoDB — https://www.mongodb.com/docs/manual/core/document/
- Redis — https://redis.io/docs/latest/data-types/
- SQLite — https://www.sqlite.org/whentouse.html
- Instruction sets (ISA) — https://www.arm.com/glossary/isa
- Threads — https://www.arm.com/glossary/isa
- Clock speed — https://www.arm.com/glossary/isa
- Processor families — https://www.arm.com/glossary/isa
- Chip fabrication — https://www.arm.com/glossary/isa
- Data structures — https://csed.acm.org/knowledge-areas/
- Algorithms — https://csed.acm.org/knowledge-areas/
- Mobile apps — https://csed.acm.org/knowledge-areas/
- Distributed systems — https://csed.acm.org/knowledge-areas/
- DevOps — https://csed.acm.org/knowledge-areas/
- Virtual machines — https://csed.acm.org/knowledge-areas/
- Embedded systems — https://csed.acm.org/knowledge-areas/
- Data engineering — https://csed.acm.org/knowledge-areas/
- Data science — https://csed.acm.org/knowledge-areas/
- High-performance computing (HPC) — https://csed.acm.org/knowledge-areas/
- CUDA — https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html
- Kubernetes — https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
- Computer fundamentals — https://www.bbc.co.uk/bitesize/subjects/z34k7ty
- Instructions — https://www.bbc.co.uk/bitesize/subjects/z34k7ty
- Input/output — https://www.bbc.co.uk/bitesize/subjects/z34k7ty
- Bits — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
- Bytes — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
- Hexadecimal — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
- Files — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files
- Folders — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files
- 32-bit — https://learn.microsoft.com/en-us/windows/win32/memory/virtual-address-space
- 64-bit — https://learn.microsoft.com/en-us/windows/win32/memory/virtual-address-space
- Windows — https://learn.microsoft.com/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode
- Kernels — https://learn.microsoft.com/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode
- Processes — https://learn.microsoft.com/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode
- Drivers — https://learn.microsoft.com/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode
- macOS — https://support.apple.com/en-in/guide/deployment/dep323ab8aa3/web
- Dual boot — https://docs.fedoraproject.org/en-US/quick-docs/
- Software architecture — https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling
- Desktop applications — https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads
- Web application — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Session
- GUI — https://docs.python.org/3/library/tkinter.html#threading-model
- Terminal — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line
- Shell — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line
- CLI — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line
- Shell scripting — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line
- PowerShell — https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line
- Linux — https://learn.microsoft.com/windows/wsl/compare-versions
- WSL — https://learn.microsoft.com/windows/wsl/compare-versions
- Package managers — https://docs.npmjs.com/
- npm — https://docs.npmjs.com/
- pip — https://docs.npmjs.com/
- Node.js — https://nodejs.org/en/learn/getting-started/introduction-to-nodejs
- Docker Compose — https://docs.docker.com/compose/
- Environment variables — https://docs.docker.com/compose/
- GitHub — https://docs.github.com/en/get-started
- Open source — https://docs.github.com/en/get-started
- Unit testing — https://docs.github.com/en/get-started
- Monitoring — https://opentelemetry.io/docs/concepts/signals/
# Cortex curriculum gap register • 18 December 2026

This is the pre-expansion baseline for release 6. It does not count later command references, lesson additions or tutor changes. A catalogue row may be an unpublished name or repeat a name across domains. The counts measure content presence only.

|Domain|Published lessons|Catalogue rows|
|---|---:|---:|
|Computing & Hardware|33|68|
|Programming & Software|9|49|
|Internet & Web|13|79|
|Data & Databases|8|46|
|Artificial Intelligence|97|146|
|Cloud & Infrastructure|5|52|
|Cybersecurity|2|38|
|Professional Engineering|2|42|
|Emerging Technologies|4|48|

## Why these gaps matter

The First computer path moves from transistors to the CPU without a worked trace connecting groups of switches to stored instructions. Making an app jumps from Git to deployment with no dedicated testing lesson. Follow a message reaches TCP without a separate address-planning step. From examples to AI lacks an independent statistics bridge. Language systems includes embeddings after transformers, so keep the embedded prerequisite review available. The everyday journeys can become transfer checks by asking what breaks when one service disappears.

The existing GPU trace has only input, parallel work and output. File systems follows a read, leaving recovery after a partial write to be taught. Authentication ends at a session and needs a separate permission decision. Git compresses initial commit, branch, changes and merge into four stages. Training, inference, attention and backpropagation share the same example warning about unrepresentative inputs, which leaves each method’s own failure mode underexplained.

## Prioritized matrix

Each row links a candidate ability to the nearest existing lesson. The test is a suggested transfer exercise. Level ranges are teaching targets on the existing 0–5 scale. P0 means address first, P1 builds on those foundations, P2 is deeper specialization. The count is the number of lesson bodies including the exact probe ignoring case, across six levels, explanations, examples, quiz and stages. Repeated prerequisite cards can increase a count. Zero excludes neither synonyms nor text elsewhere in the site. Status is the baseline teaching gap. Every row has been scanned, none has a verified learner result. Sources anchor the broader domains. Exercise design and priorities are editorial recommendations.

|Domain|Baseline anchor|Probe|Matches|Missing or deeper exercise|Prerequisites to teach locally|Levels|Priority|Baseline status|Verification|Source|
|---|---|---|---:|---|---|---|---|---|---|---|
|Digital basics|Binary|character encoding|0|Show why the same letter can take different byte counts. Save a name in two encodings and reopen it.|bits, bytes|0–3|P0|No exact match|Scan only|[UTF](https://docs.python.org/3/howto/unicode.html)|
|Everyday computing|File systems|file extension|0|Distinguish a file name from its contents. Renaming a photo cannot turn it into a document.|folder, file|0–2|P0|No exact match|Scan only|[MIT](https://missing.csail.mit.edu/)|
|Resilience|SSD|restore test|0|Recover a deleted version from an independent copy. Compare synchronization with a tested backup.|files, versions|0–4|P0|No exact match|Scan only|[OPS](https://sre.google/sre-book/table-of-contents/)|
|Statistics|Data science|sampling bias|0|Survey only club members and compare the result with a school-wide sample before inferring preferences.|counts, fractions|0–4|P0|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Frontend|Frontend|semantic HTML|0|Operate a form without a mouse. Compare a real button with clickable text under keyboard navigation.|browser, HTML|0–4|P0|No exact match|Scan only|[WEB](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core)|
|Accessibility|Website|focus order|0|Track the active control through a dialog, zoom text and return focus to the opener.|keyboard, screen|0–4|P0|No exact match|Scan only|[A11Y](https://www.w3.org/TR/WCAG22/)|
|APIs|API|idempotent|0|Simulate a lost reply after a successful order. Compare retrying an ordinary submission with replacing a named value.|request, response|2–5|P0|No exact match|Scan only|[HTTP](https://www.rfc-editor.org/rfc/rfc9110)|
|Identity|Authentication|authorization|2|A student signs in successfully but cannot edit another student’s grade. Change only the permission.|accounts, sessions|0–4|P0|Depth review|Scan only|[SEC](https://csrc.nist.gov/pubs/sp/800/218/final)|
|Databases|PostgreSQL|rollback|2|Interrupt a transfer between two balances. Compare independent changes with a transaction that can be undone.|rows, updates|1–5|P0|Depth review|Scan only|[DATA](https://www.postgresql.org/docs/current/tutorial-transactions.html)|
|DevSecOps|DevOps|provenance|1|Trace which reviewed source and build produced a downloaded artifact. Discuss why a trusted-looking name is insufficient.|versions, builds|1–5|P0|Depth review|Scan only|[SEC](https://csrc.nist.gov/pubs/sp/800/218/final)|
|Software testing|Deployment|unit test|0|Show a passing isolated check and a failing integration. Test empty input before marking the fix complete.|functions, input|0–4|P0|No exact match|Scan only|[TEST](https://docs.python.org/3/library/unittest.html)|
|Debugging|Python|breakpoint|0|Stop before an incorrect calculation, compare expected and actual values, then write a regression test.|variables, control flow|0–4|P0|No exact match|Scan only|[MIT](https://missing.csail.mit.edu/)|
|Observability|Backend|distributed trace|0|Link a slow order’s events, timing measurements and request path. Identify the delayed step without logging personal data.|services, time|1–5|P0|No exact match|Scan only|[OTel](https://opentelemetry.io/docs/concepts/signals/)|
|Developer environment|Python|PATH variable|0|Select between two installed versions in a sandbox. Identify which interpreter will receive a package.|commands, folders|0–4|P0|No exact match|Scan only|[MIT](https://missing.csail.mit.edu/)|
|Licensing|Git|redistribution|1|Read a public project with no explicit license and compare with an open license before sharing a modified copy.|source, authorship|0–4|P0|Depth review|Scan only|[OSS](https://opensource.org/osd)|
|Ethics and privacy|AI agents|retention period|0|Choose what to retain from a tutoring session and explain consent, deletion and accidental sharing.|data, identity|0–4|P0|No exact match|Scan only|[AI](https://www.nist.gov/itl/ai-risk-management-framework)|
|Operating systems|Scheduling|deadlock|0|Have two tasks each hold something the other needs. Release one and compare with slow scheduling.|threads, resources|1–4|P1|No exact match|Scan only|[OS](https://docs.kernel.org/admin-guide/index.html)|
|Kernels|System calls|interrupt|5|Trace a key press to a waiting app and distinguish hardware notification from a program request.|devices, memory|2–5|P1|Depth review|Scan only|[OS](https://docs.kernel.org/admin-guide/index.html)|
|Storage|File systems|journaling|0|Interrupt a file update. Compare recovery of directory information with recovery of every byte.|blocks, paths|1–5|P1|No exact match|Scan only|[FS](https://docs.kernel.org/filesystems/index.html)|
|Networking|Router|subnet mask|0|Decide which of two destinations a laptop can reach directly and which needs a gateway.|IP addresses|1–4|P1|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Internet|Website|cache-control|0|Change a picture online and explain why another visitor can still see an old copy.|HTTP, browsers|1–4|P1|No exact match|Scan only|[HTTP](https://www.rfc-editor.org/rfc/rfc9110)|
|Virtualization|Virtual machines|hypervisor|1|Allocate two pretend computers more memory than a host can comfortably supply and explain sharing.|RAM, OS|1–4|P1|Depth review|Scan only|[OS](https://docs.kernel.org/admin-guide/index.html)|
|Paradigms|Programming languages|immutable|0|Calculate a shopping total with changing state and with a sequence of transformations. Compare side effects.|values, functions|1–4|P1|No exact match|Scan only|[PY](https://docs.python.org/3/howto/functional.html)|
|Translation|Compiler|linker|0|Combine compiled pieces and explain why a missing function can stop linking despite valid syntax.|source, binaries|1–4|P1|No exact match|Scan only|[MIT](https://missing.csail.mit.edu/)|
|Algorithms|Algorithms|time complexity|0|Double a sorted list. Count questions needed for linear and binary search, including the cost of first sorting.|comparison, list|1–5|P1|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Mathematics|Backpropagation|finite difference|0|Nudge a weight twice and compare loss changes with the derivative. Separate slope from learning rate.|fractions, graphs|1–5|P1|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Requirements|Deployment|acceptance criteria|0|Turn “fast enough” into a measurable response target for a named task and device.|user, task|0–4|P1|No exact match|Scan only|[SE](https://www.computer.org/education/bodies-of-knowledge/software-engineering)|
|Design|Backend|message queue|0|Handle an order while email delivery is delayed. Show duplicate delivery and a safe retry.|requests, storage|2–5|P1|No exact match|Scan only|[OPS](https://sre.google/sre-book/table-of-contents/)|
|Mobile|Mobile apps|permission prompt|0|Deny camera access and still let someone choose an existing picture. Explain least access.|apps, files|0–4|P1|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Cryptography|Encryption|digital signature|0|Separate secrecy from proving who signed an update. Check what a changed file invalidates.|keys, identity|1–4|P1|No exact match|Scan only|[SEC](https://csrc.nist.gov/pubs/sp/800/218/final)|
|Infrastructure|Cloud computing|egress|69|Follow a transfer out of a cloud region and estimate cost using explicitly illustrative unit prices.|bytes, regions|1–4|P1|Depth review|Scan only|[OPS](https://sre.google/sre-book/table-of-contents/)|
|Operations|Kubernetes|readiness probe|0|Start a slow service. Separate a running process from a service ready to receive requests.|containers, routing|2–5|P1|No exact match|Scan only|[K8s](https://kubernetes.io/docs/concepts/overview/)|
|Reliability|Deployment|error budget|0|Calculate allowed failures for an illustrative target and decide whether to postpone a risky release.|percentages, monitoring|2–5|P1|No exact match|Scan only|[OPS](https://sre.google/sre-book/table-of-contents/)|
|Incident response|DevOps|postmortem|0|Construct a failure timeline and assign recovery checks without blaming the last person who edited code.|deployments, logs|1–4|P1|No exact match|Scan only|[OPS](https://sre.google/sre-book/table-of-contents/)|
|Machine learning|AI evaluation|false negative|0|Compare two models with matching accuracy but different missed cases on a rare class.|labels, rates|1–5|P1|No exact match|Scan only|[AI](https://www.nist.gov/itl/ai-risk-management-framework)|
|MLOps|MLOps|data drift|0|Change the mix of incoming cases while keeping code fixed. Compare inputs and delayed quality measures.|training, testing|2–5|P1|No exact match|Scan only|[AI](https://www.nist.gov/itl/ai-risk-management-framework)|
|AI systems|RAG|source freshness|0|Separate failure to find a note from failure to interpret a correct note. Measure each with a dated example.|retrieval, generation|1–5|P1|No exact match|Scan only|[AI](https://www.nist.gov/itl/ai-risk-management-framework)|
|AI safety|AI safety and alignment|human review|2|Set a rule for handing uncertain results to a person, then measure incorrect approvals and unnecessary escalations.|mistakes, evidence|0–5|P1|Depth review|Scan only|[AI](https://www.nist.gov/itl/ai-risk-management-framework)|
|Firmware|Laptop|firmware update|0|Trace a signed update and recovery path using a diagram only. Distinguish startup code from the installed OS.|power, storage|1–4|P1|No exact match|Scan only|[SEC](https://csrc.nist.gov/pubs/sp/800/218/final)|
|Edge computing|IoT|edge computing|0|Disconnect the network and compare a local alarm with one dependent on a distant server.|sensors, latency|0–4|P1|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Professional practice|Git|code review|0|Review a proposed change against a requirement and a test. Preserve a decision record for the next maintainer.|commits, collaboration|0–4|P1|No exact match|Scan only|[SE](https://www.computer.org/education/bodies-of-knowledge/software-engineering)|
|Architecture|CPU|pipeline hazard|0|Delay one instruction that depends on another. Count idle cycles before and after forwarding a result.|registers, clock|2–5|P2|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Electronics|Transistor|noise margin|0|Show why a range of voltages can represent one bit and what happens in the uncertain range.|voltage, logic gates|1–4|P2|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Runtimes|Interpreter|garbage collection|0|Follow references to two objects, drop one reference and determine which space may be reclaimed.|memory, references|1–4|P2|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Graphics|Launching a game|rasterization|0|Turn one triangle into covered pixels. Test what happens when two surfaces overlap.|coordinates, pixels|1–5|P2|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Distributed systems|Distributed systems|quorum|0|Disconnect one replica and compare how many acknowledgments are needed before a write is accepted.|replicas, failures|2–5|P2|No exact match|Scan only|[OPS](https://sre.google/sre-book/table-of-contents/)|
|Language models|Inference|KV cache|0|Reuse earlier attention information during text generation. Contrast speed gains with memory needed for longer conversations.|tokens, attention|3–5|P2|No exact match|Scan only|[GPU](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html)|
|GPU computing|CUDA|coalesced|0|Compare nearby and scattered reads by neighbouring workers. Count memory transfers under an explicit simplified layout.|addresses, threads|2–5|P2|No exact match|Scan only|[GPU](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html)|
|High-performance computing|High-performance computing (HPC)|speedup|0|Time a fixed shared job while varying workers and serial work. Explain why doubling workers may save little.|parallel work, time|1–5|P2|No exact match|Scan only|[GPU](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html)|
|Embedded systems|Embedded systems|watchdog|0|Simulate a stuck controller. Explain why a restart timer needs a safe fallback state.|loops, sensors|1–4|P2|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|
|Emerging computing|Quantum computing|decoherence|0|Distinguish ideal repeat trials from noise. Show why one reading cannot reveal a whole probability distribution.|probability, qubits|2–5|P2|No exact match|Scan only|[CS](https://csed.acm.org/knowledge-areas/)|

## Source key

- [CS](https://csed.acm.org/knowledge-areas/)
- [SE](https://www.computer.org/education/bodies-of-knowledge/software-engineering)
- [MIT](https://missing.csail.mit.edu/)
- [OS](https://docs.kernel.org/admin-guide/index.html)
- [FS](https://docs.kernel.org/filesystems/index.html)
- [HTTP](https://www.rfc-editor.org/rfc/rfc9110)
- [WEB](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core)
- [A11Y](https://www.w3.org/TR/WCAG22/)
- [SEC](https://csrc.nist.gov/pubs/sp/800/218/final)
- [DATA](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [AI](https://www.nist.gov/itl/ai-risk-management-framework)
- [GPU](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html)
- [OPS](https://sre.google/sre-book/table-of-contents/)
- [OTel](https://opentelemetry.io/docs/concepts/signals/)
- [OSS](https://opensource.org/osd)
- [K8s](https://kubernetes.io/docs/concepts/overview/)
- [PY](https://docs.python.org/3/howto/functional.html)
- [TEST](https://docs.python.org/3/library/unittest.html)
- [UTF](https://docs.python.org/3/howto/unicode.html)

## Per-lesson depth scan

These are card placements, not independently written pages. Technical-stage counts reflect the underlying trace. Repeated advanced paragraphs flag where a shared explanation needs checking against the individual subject. No automatic score for understanding is assigned.

|Topic|Prerequisite keys|Stages|Lessons sharing first advanced paragraph|
|---|---|---:|---:|
|Laptop|computer → data → code → bit → chip → memory → power|9|1|
|CPU|computer → data → code → bit → chip → memory → power|5|1|
|Motherboard|computer → data → code → bit → chip → memory → power|4|1|
|Keyboard|computer → data → code → bit → chip → memory → power|3|1|
|GPU|computer → data → code → bit → chip → memory → graphics → program|3|1|
|RAM|computer → data → code → bit → chip → memory → power|4|1|
|SSD|computer → data → code → bit → chip → memory → power|4|1|
|Battery|computer → data → bit → power → code → chip|3|1|
|Cooling|computer → data → bit → power → code → chip|3|1|
|CPU cores|computer → data → code → bit → chip → memory → power|4|1|
|ALU|computer → data → code → bit → chip → memory → power|4|1|
|Registers|computer → data → code → bit → chip → memory → power|3|1|
|Cache|computer → data → code → bit → chip → memory → power|4|1|
|Transistor|computer → data → bit → power → code → chip|4|1|
|Logic gates|computer → data → bit → power → code → chip|4|1|
|Binary|computer → data → bit|4|1|
|Programming languages|computer → data → code → program → bit → chip → memory|4|1|
|Compiler|computer → data → code → program → bit → chip → memory|4|1|
|Internet|computer → data → code → net → server|5|1|
|DNS|computer → data → code → net → server|4|1|
|API|computer → data → code → net → server → program|5|1|
|Frontend|computer → data → code → net → server → program|4|1|
|Backend|computer → data → code → net → server → program|5|1|
|Database|computer → data → code → store → net → server|4|1|
|Neural network|computer → data → code → ai → ml → model → networks → predict|4|1|
|Embeddings|computer → data → code → ai → ml → model → vector → embed → store|4|1|
|Vector database|computer → data → code → ai → ml → model → vector → embed → store|4|1|
|RAG|computer → data → code → ai → ml → model → language → source → retrieve → chunks → vector → embed → store → search → large → bit → tokens → context → networks → attention → transform → train → weights → generate|13|1|
|Deployment|computer → data → code → net → server → cloud → bit → chip → memory → os|5|1|
|Docker|computer → data → code → bit → chip → memory → os → net → server → cloud → box|4|1|
|Git|computer → data → code → program → net → server|4|1|
|Encryption|computer → data → code → net → server → bit|4|1|
|Authentication|computer → data → code → net → server → bit|4|1|
|TypeScript|computer → data → code → program → bit → chip → memory|4|1|
|JavaScript|computer → data → code → program → bit → chip → memory|4|1|
|Python|computer → data → code → program → bit → chip → memory|4|1|
|Java|computer → data → code → program → bit → chip → memory|4|1|
|LLM|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|5|1|
|AI agents|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|5|1|
|Cloud computing|computer → data → code → net → server → cloud → bit → chip → memory → os|5|1|
|Operating systems|computer → data → code → bit → chip → memory → os|5|1|
|IoT|computer → data → code → bit → chip → net|5|1|
|Blockchain|computer → data → code → bit → chip → net|5|1|
|Semiconductor physics|computer → data → bit → power → code → chip|4|1|
|Router|computer → data → code → net → server|4|1|
|Network switch|computer → data → code → net → server|4|1|
|TCP|computer → data → code → net → server|4|1|
|Website|computer → data → code → net → server → program|5|1|
|Firewall|computer → data → code → net → server|4|1|
|Scheduling|computer → data → code → bit → chip → memory → os|4|1|
|Virtual memory|computer → data → code → bit → chip → memory → os|4|1|
|Memory management|computer → data → code → bit → chip → memory → os|4|1|
|File systems|computer → data → code → bit → chip → memory → os|4|1|
|System calls|computer → data → code → bit → chip → memory → os|4|1|
|Interpreter|computer → data → code → program → bit → chip → memory|4|1|
|Transformer|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform|5|1|
|Training|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|4|1|
|Inference|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|4|1|
|Backpropagation|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|4|1|
|Attention|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform|4|1|
|Artificial intelligence|computer → data → code → ai → program|5|1|
|Quantum computing|computer → data → bit → quantum|4|1|
|Computer networks|computer → data → code → net → server|4|1|
|Streaming a video|computer → data → code → net → server → bit → chip → memory → graphics|7|1|
|Asking an AI assistant|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|7|1|
|Launching a game|computer → data → code → bit → chip → memory → graphics → program|6|1|
|Machine learning|computer → data → code → ai → ml → model → predict|5|11|
|Supervised learning|computer → data → code → ai → program|5|11|
|Unsupervised learning|computer → data → code → ai → program|5|11|
|Semi-supervised learning|computer → data → code → ai → program|5|11|
|Self-supervised learning|computer → data → code → ai → program|5|11|
|Reinforcement learning|computer → data → code → ai → program|5|11|
|Online learning|computer → data → code → ai → program|5|11|
|Active learning|computer → data → code → ai → program|5|11|
|Transfer learning|computer → data → code → ai → program|5|11|
|Federated learning|computer → data → code → ai → program|5|11|
|Continual learning|computer → data → code → ai → program|5|11|
|Linear regression|computer → data → code → ai → ml → model → predict → vector|5|8|
|Logistic regression|computer → data → code → ai → ml → model → predict → vector|5|8|
|Polynomial regression|computer → data → code → ai → ml → model → predict → vector|5|8|
|Decision trees|computer → data → code → ai → ml → model → predict → tree|5|8|
|Random forest|computer → data → code → ai → ml → model → predict → tree|5|8|
|Support vector machines (SVM)|computer → data → code → ai → ml → model → predict → vector|5|8|
|K-nearest neighbors (KNN)|computer → data → code → ai → ml → model → predict → vector|5|8|
|Naive Bayes|computer → data → code → ai → ml → model → predict → vector|5|8|
|K-means clustering|computer → data → code → ai → ml → model → predict → vector|5|7|
|Hierarchical clustering|computer → data → code → ai → ml → model → predict → vector|5|7|
|DBSCAN|computer → data → code → ai → ml → model → predict → vector|5|7|
|Principal component analysis (PCA)|computer → data → code → ai → ml → model → predict → vector|5|7|
|Gaussian mixture models (GMM)|computer → data → code → ai → ml → model → predict → vector|5|7|
|Isolation forest|computer → data → code → ai → ml → model → predict → vector|5|7|
|Hidden Markov models (HMM)|computer → data → code → ai → ml → model → predict → vector|5|7|
|Gradient boosting|computer → data → code → ai → ml → model → predict → tree|5|5|
|AdaBoost|computer → data → code → ai → ml → model → predict → tree|5|5|
|XGBoost|computer → data → code → ai → ml → model → predict → tree|5|5|
|LightGBM|computer → data → code → ai → ml → model → predict → tree|5|5|
|CatBoost|computer → data → code → ai → ml → model → predict → tree|5|5|
|Deep learning|computer → data → code → ai → ml → model → networks → predict|5|13|
|Multilayer perceptron (MLP)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|CNN|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|RNN|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Long short-term memory (LSTM)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Gated recurrent unit (GRU)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Autoencoders|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Variational autoencoders (VAE)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Generative adversarial networks (GAN)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Diffusion models|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Graph neural networks (GNN)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|Mixture of experts (MoE)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|State space models (SSM)|computer → data → code → ai → ml → model → predict → networks → vector|5|13|
|GPT|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Claude|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Gemini|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Grok|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Llama|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Mistral|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Mixtral|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|DeepSeek|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Qwen|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Gemma|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Phi|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|BERT|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|RoBERTa|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|T5|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Falcon|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|CLIP|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Whisper|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → family → access|5|17|
|Classical AI|computer → data → code → ai → program|5|1|
|NLP|computer → data → code → ai → ml → model → language → vector → embed → networks|5|1|
|Computer vision|computer → data → code → ai → ml → model → networks → vector|5|1|
|Generative AI|computer → data → code → ai → ml → model → language → vector → embed → networks|5|1|
|Small language models (SLM)|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|5|1|
|Vision language models (VLM)|computer → data → code → ai → ml → model → language → vector → embed → networks|5|1|
|Multimodal AI|computer → data → code → ai → ml → model → language → vector → embed → networks|5|1|
|Speech recognition|computer → data → code → ai → ml → model → networks → vector|5|1|
|Text-to-speech (TTS)|computer → data → code → ai → ml → model → networks → vector|5|1|
|Image generation|computer → data → code → ai → ml → model → networks → vector|5|1|
|Video generation|computer → data → code → ai → ml → model → networks → vector|5|1|
|Audio generation|computer → data → code → ai → ml → model → networks → vector|5|1|
|Robotics|computer → data → code → bit → chip → ai|5|1|
|Recommendation systems|computer → data → code → ai → program|5|1|
|Agentic AI|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|5|1|
|Knowledge graphs|computer → data → code → ai → program|5|1|
|Embedding models|computer → data → code → ai → ml → model → vector → embed → store|5|1|
|Fine-tuning|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|5|1|
|Quantization|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|5|1|
|Knowledge distillation|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights|5|1|
|AI evaluation|computer → data → code → ai → program|5|1|
|MLOps|computer → data → code → ai → program|5|1|
|LLMOps|computer → data → code → ai → ml → model → language → large → bit → tokens → vector → embed → networks → attention → transform → train → weights → generate → truth → net → server|5|1|
|AI safety and alignment|computer → data → code → ai → program|5|1|
|PostgreSQL|computer → data → code → store → net → server|5|5|
|MySQL|computer → data → code → store → net → server|5|5|
|MongoDB|computer → data → code → store → net → server|5|5|
|Redis|computer → data → code → store → net → server|5|5|
|SQLite|computer → data → code → store → net → server|5|5|
|Instruction sets (ISA)|computer → data → code → bit → chip → memory → power|5|5|
|Threads|computer → data → code → bit → chip → memory → power|5|5|
|Clock speed|computer → data → code → bit → chip → memory → power|5|5|
|Processor families|computer → data → code → bit → chip → memory → power|5|5|
|Chip fabrication|computer → data → bit → power → code → chip|5|5|
|Data structures|computer → data → code → program|5|1|
|Algorithms|computer → data → code → program|5|1|
|Mobile apps|computer → data → code → net → server → program|5|1|
|Distributed systems|computer → data → code → net → server → cloud → bit → chip → memory → os|5|1|
|DevOps|computer → data → code → program → net → server|5|1|
|Virtual machines|computer → data → code → bit → chip → memory → os|5|1|
|Embedded systems|computer → data → code → bit → chip → memory → power|5|1|
|Data engineering|computer → data → code → store → ai → ml → model → predict|5|1|
|Data science|computer → data → code → store → ai → ml → model → predict|5|1|
|High-performance computing (HPC)|computer → data → code → bit → chip → memory → graphics → program|5|1|
|CUDA|computer → data → code → bit → chip → memory → graphics → program|5|1|
|Kubernetes|computer → data → code → bit → chip → memory → os → net → server → cloud → box|5|1|
