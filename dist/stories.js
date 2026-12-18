// Starter examples, each with an observable result and an independent transfer check.
export const stories=Object.fromEntries(`
laptop|How does a closed box become a working desk?|Press power → Check the parts → Open your workspace|Would a charged battery alone start a damaged computer?|No. The machine also needs working parts and instructions to start them.
cpu|How does a calculator find 2 + 3?|Read the sum → Add two numbers → Keep 5|What changes if the second number becomes 4?|The same instruction now gives 6. Changing the information did not change the instruction.
motherboard|How does a saved photo get from one part to another?|Find photo → Send its pieces → Draw picture|Would a larger drive repair a broken connection?|No. Having space and having a path to that space are separate needs.
keyboard|How does the computer know which letter you pressed?|Press A → Identify its position → Show a letter|Can the same key produce a different symbol?|Yes. The keyboard reports a key. The selected layout and other keys help determine the symbol.
gpu|Why split a picture among many workers?|96 squares → 8 at a time → 12 rounds|Could 8 workers finish 96 squares in one round?|No. Each paints one square per round here. If all 8 stay busy, they need 12 rounds.
ram|Where does your unfinished drawing live?|Open a copy → Edit on the worktable → Save to keep it|Will a bigger worktable keep a file safe during a power cut?|No. It helps fit more work. A lasting copy must have been saved elsewhere.
ssd|Why is a saved drawing still there tomorrow?|Save picture → Keep electrical states → Read after restart|Can an unsaved change be recovered from this drive?|Only if a program wrote a copy, for example by saving automatically.
battery|What powers a laptop on a train?|Stored energy → Moving electric charge → Working parts|Does twice the stored energy always mean twice the running time?|Only at the same average rate of use, assuming comparable losses.
cooling|Why does a laptop get noisier during a game?|Chip warms → Heat reaches fins → Air carries heat away|Does the fan make the heat disappear?|No. Heat moves into the surrounding air.
cpu-cores|Could two cooks make breakfast faster?|Two dishes → Two workers → Both dishes ready|Can a second worker butter toast before it is toasted?|No. Some steps must wait for earlier results.
alu|Where inside the computer is a sum actually made?|Two numbers → Adding circuit → One sum|Does storing 2 and 3 add them?|No. Storage holds values. The adding circuit combines them.
registers|How can a worker keep two numbers close at hand?|Hold 2 and 3 → Pass both to adder → Hold 5|If the result replaces 2, is 2 still in that slot?|No. One slot now has the new value. A separate copy would be needed.
cache|Why keep the same book beside your bed?|First long trip → Keep nearby copy → Faster second read|What if you need a different book tomorrow?|The nearby copy may not help. A new trip may be necessary.
transistor|Can one electrical signal control another?|Control changes → Path opens → Charge can move|Is an open path enough for current?|A push between the ends and a complete path are also needed.
logic-gates|How could a door require two buttons together?|One pressed → Check both → Door stays shut|Which rule allows just one pressed button?|OR accepts either button. AND requires both.
binary|Can four lights show the number five?|Each light has a value → Turn on 4 and 1 → Read 5|How would you show six?|Turn on 4 and 2. The other lights stay off.
programming-languages|How do we give a machine clear directions?|Describe a task → Translate the steps → Carry them out|Can perfectly written instructions produce the wrong result?|Yes. The author may have described the wrong task correctly.
compiler|How does a written instruction become something a machine can run?|Read 2 + 3 → Check its structure → Translate the sum|Why might “2 +” be rejected?|A number or another expression is missing after the plus sign.
internet|How can a picture reach a friend far away?|Split into bundles → Pass between networks → Put together|If home Wi-Fi works, can you always reach a distant friend?|No. Nearby devices can stay connected even when the outside connection is broken.
dns|Why can you type a name instead of remembering a number?|Site name → Address lookup → Network address|Does finding an address mean the page will load?|No. The computer at the address still has to respond.
api|How can two programs agree on what to ask and return?|Ask for a city → Check the request → Return weather|If a weather service expects a city and receives only a date, what is missing?|It needs the location or an agreed default. The rules decide how it reports the missing information.
frontend|What happens when you tap a counter?|Tap → Add one → Redraw number|Does a counter always need the internet?|No. A device can count locally.
backend|Who gets the last seat when two people tap together?|Two requests → Reserve once → One confirmation|Can hiding a button on one phone prevent double booking?|No. The shared service must protect the reservation when requests arrive together.
database|How does a library find book 42 among thousands?|Give book number → Look up record → Read title|Why use a book number instead of the title alone?|Several copies can share a title. A unique number distinguishes them.
neural-network|How can many small decisions help recognize a picture?|Measure picture → Combine clues → Score possible labels|If one clue changes, must the final label change?|No. Other clues may still give the same label the largest score.
embeddings|How could a computer find “kitten” when you typed “cat”?|Learn from examples → Assign coordinates → Compare positions|Does being close on this map prove two claims agree?|No. Two statements can discuss the same thing and contradict each other.
vector-database|How can a library search by resemblance?|Store coordinates → Compare question → Return nearby items|What goes wrong if two maps use unrelated scales and axes?|Nearby coordinates may have unrelated meanings. Compare items encoded in a compatible space.
rag|Your friend missed class. How could they know which questions the teacher marked?|Find class notes → Read the relevant lines → Answer with evidence|The closest note is from last year. Can you trust it for tomorrow’s exam?|No. Check the date and teacher. If current evidence is missing, say what you cannot establish.
deployment|How does a project on your desk reach other people?|Prepare a copy → Check it → Make it available|If you edit the copy on your desk, does everyone see it?|Only when that change reaches the version people use.
docker|How can two classrooms run the same quiz with the right tools?|Pack the kit → Start two copies → Run separately|Does stopping one copy destroy the kit?|No. A running copy and the template used to start it are different things.
git|How can two writers try endings without losing the original?|Save story → Try another ending → Choose changes|What if both writers change the same line differently?|Someone may need to decide how to combine the two edits.
encryption|How can you send a private note across a shared route?|Readable note → Scramble with a key → Unlock with the right key|Does hiding the words also hide who sent them?|Not necessarily. Delivery information can remain visible.
authentication|How does a school check that an account belongs to you?|Give a name → Provide proof → Start a visit|Does proving your identity let you see everyone’s marks?|No. A second decision checks what you are allowed to see.
typescript|What if a shop mistakes a number for a piece of writing?|Expect a number → Check the value’s kind → Warn before use|Can a type check alone prove the price is fair?|No. A price can be a number and still be wrong.
javascript|What makes a web page respond to a tap?|Tap → Run instructions → Update page|Why can a local counter work while a weather button fails?|The weather button may depend on a distant computer.
python|How can a computer rename a hundred photos for you?|Choose photos → Repeat naming rule → Review new names|What if two new names are identical?|The program needs a rule to avoid overwriting a file.
java|How can two different computers follow the same library rules?|Write once → Translate for a reader → Run on each device|Can every computer read the translated instructions unaided?|No. The computer needs a compatible reader and any other required tools.
llm|How can a computer continue “After the rain, the sky…” in several sensible ways?|Read earlier words → Score possible continuations → Add one piece|If the next word sounds right, does that prove the answer is true?|No. A likely continuation can be false. Check names, dates and claims against a source.
ai-agents|Can a helper check your calendar before suggesting a meeting?|Ask for an hour → Read allowed times → Suggest a slot|Does suggesting a slot book the meeting?|No. Booking is a separate action requiring permission.
cloud-computing|Can you use a computer in another building from home?|Send a task → Remote machine works → Receive result|If the connection breaks, is your saved remote copy deleted?|No. Being unable to reach a copy is different from losing it.
operating-systems|How can one device play a song while you draw?|Apps ask for time → Manager shares parts → Both make progress|Why can an app open one photo but not another?|The manager can grant access to one file and protect another.
iot|How can a plant pot tell you when it needs water?|Measure moisture → Send reading → Show reminder|What if yesterday’s dry reading appears after you watered the plant?|Check the reading time before acting.
blockchain|How could several people notice a changed notebook page?|Make a fingerprint → Link pages → Check copies|Does agreement about a record prove the original story was true?|No. A group can preserve an inaccurate report.
semiconductor|How can a material sometimes let electricity through?|Change local conditions → Change mobile charges → Change current|Is a hole a tiny drilled opening?|No. It describes a missing electron in a place one could occupy.
router|Who chooses the next road for a message?|Read destination → Match a route → Send onward|Does the first router choose every later turn?|Usually each router makes its own next-step decision.
switch|How does a message reach the right desk in a room?|Learn locations → Read destination → Choose a cable|What if the switch has not learned the destination?|It may send copies to several eligible ports until it knows more.
tcp|How can missing pages arrive in the right order?|Number pieces → Notice a gap → Send missing piece again|Can page three arrive before page two?|Yes. Delivery to the program can wait until the gap is filled.
website|How does an address turn into a page of pictures?|Find site → Ask for files → Draw page|Can the text appear without its pictures?|Yes. Those files can arrive separately or fail independently.
firewall|How can a gate let one message through but block another?|Read delivery details → Compare rules → Allow or drop|Is every allowed message harmless?|No. Matching an allowed route does not prove the contents are safe.
scheduling|How do two jobs take turns on one worker?|Run A → Save its place → Run B|When A resumes, must it start over?|No. Its saved place lets it continue.
virtual-memory|Why can two apps use the same locker number safely?|Private number → Consult map → Real location|Does a missing page always mean a crash?|No. The system can often supply a valid missing page and retry.
memory-management|How does a computer keep two jobs from using the same space accidentally?|Ask for space → Assign it → Return it|Does booking space always fill it immediately?|No. A reservation and actual use can happen at different times.
file-systems|How can a name lead to a picture on a drive?|Follow folders → Locate pieces → Read picture|Does renaming a picture change all its colours?|No. The name and picture contents are separate.
system-calls|How does an app ask for a protected file?|Make request → Check permission → Return data or refusal|Can the request be correct but still refused?|Yes. A valid request may lack permission.
interpreter|How can a program follow a recipe step by step?|Read command → Pick action → Update result|What happens if “show” comes before “add 3”?|You see the earlier value because the addition has not happened yet.
transformer|In “The cup fell and it broke”, what does “it” refer to?|Read pieces → Weigh nearby clues → Update meaning|Can a model predicting the next word read that future word first?|A causal model hides later positions so it cannot copy the answer.
training|How can repeated practice improve guesses?|Guess → Compare with answer → Adjust settings|Can someone memorize practice questions but fail a new one?|Yes. That is why a separate test matters.
inference|Can a learned rule answer a question it has never seen?|New input → Apply fixed rule → Prediction|If a rule doubles and adds one, what happens to 5?|It becomes 11. The input changed but the rule stayed fixed.
backpropagation|Which earlier dial contributed to a wrong final answer?|Measure miss → Trace influence back → Report sensitivities|Does measuring a dial’s influence turn it?|No. A separate update uses that information to change it.
attention|Which earlier words help explain a new word?|Ask what matters → Compare clues → Blend information|If one clue gets more of a fixed total, what happens to the others together?|Their combined share must fall.
ai|How might a computer sort pet photos without anyone naming each new picture?|Learn clues → Inspect photo → Suggest label|Can a strong score still be wrong?|Yes. A confident guess is still a guess.
quantum|How can repeating the same preparation give different answers?|Prepare → Change the chances → Read one result|Do equal chances guarantee five ones in ten trials?|No. Small groups of trials can differ from the long-run pattern.
networks|Can two devices share a worksheet without reaching the outside world?|Choose printer → Send worksheet → Receive status|Does a local printer always need internet access?|No. The local connection can carry the job.
video|How can a film begin before the whole file arrives?|Receive a strip → Keep some ahead → Play while fetching|When does playback stop if delivery slows?|When the waiting supply runs out and the next piece is missing.
assistant|What happens between asking a question and seeing a reply?|Send question → Predict pieces → Display reply|Does a quick reply prove the service searched current sources?|No. Finding a source is a separate operation.
game|How does a tap make a car turn on screen?|Read steering → Update position → Draw next picture|If the car moved in memory but no new frame appeared, what would you see?|The old picture stays visible until the display receives another one.
cuda|How can a program ask a graphics chip to brighten a million dots?|Prepare pixels → Share calculations → Read brighter image|Would sending one addition to a graphics chip always save time?|No. Setup and moving the data may take longer than the addition.
kubernetes|How can a website keep three copies working when one stops?|Request three → Count two → Start a replacement|Does replacing a copy restore everything kept only inside it?|No. Important data needs storage that outlives that copy.
`.trim().split('\n').map(x=>{const [id,...v]=x.split('|');return[id,v]}))
export const scenes=Object.fromEntries(`
machine-learning|How many loaves should we bake?|Count past sales → Find a weekly pattern → Estimate Monday’s demand|A new holiday may break the pattern.
supervised-learning|Which letters are junk?|Mark examples → Learn clues → Sort new mail|Wrong marks teach the wrong lesson.
unsupervised-learning|Which shoppers buy similar things?|Collect baskets → Compare contents → Group baskets|Similar baskets need not mean similar people.
semi-supervised-learning|Can ten named flowers help sort a hundred?|Name a few → Compare shapes → Suggest more names|A new species may get a familiar name by mistake.
self-supervised-learning|Can a book set its own quiz?|Hide a word → Guess it → Uncover and compare|Several guesses may fit even if only one was printed.
reinforcement-learning|How could a toy learn a maze?|Try a turn → Earn points for progress → Change future choices|Rewarding steps alone could encourage endless walking.
online-learning|How can a shop adapt day by day?|Guess sales → See today’s total → Revise tomorrow’s guess|One festival can distort the next guess.
active-learning|Which photo should we ask a teacher to name?|Find uncertain cases → Ask about one → Learn from the answer|Only asking about blurry photos may waste the teacher’s time.
transfer-learning|Can practice spotting cats help with leaves?|Learn edges → Practise on leaves → Recognize shapes|Practice with sounds may transfer less well to shapes.
federated-learning|Can phones learn together without sharing typed messages?|Practise locally → Send changes → Combine changes|Changes can still reveal clues about private messages.
continual-learning|Can a camera learn new signs without forgetting old ones?|Read old signs → Learn new signs → Retest both|Testing only new signs hides forgetting.
linear-regression|How much might a larger flat cost?|Plot sizes and prices → Fit a straight line → Read a price|Two streets can have very different prices for the same size.
logistic-regression|How likely is this message to be junk?|Count clues → Combine them → Estimate a chance|Changing the cutoff changes which messages get blocked.
polynomial-regression|Do hotter days always sell more ice cream?|Compare days → Fit a curve → Estimate sales|The curve may bend wildly beyond temperatures we saw.
decision-trees|Will my parcel arrive today?|Check distance → Check traffic → Follow a branch|A wrong first turn can send every later question off track.
random-forest|Can many different sets of questions improve a guess?|Vary examples → Grow trees → Combine guesses|Identical trees tend to repeat the same mistake.
support-vector-machines|Can we sort seeds by length and width?|Mark seeds on paper → Leave a wide gap → Pick a side|Overlapping groups make a clean dividing line impossible.
k-nearest-neighbors|What might this house sell for?|Compare size and location → Pick similar homes → Average prices|Distant homes may be poor guides even at the same size.
naive-bayes|Does “free prize” suggest junk mail?|Count words in old mail → Combine clues → Choose a group|Words that often travel together can count the same clue twice.
k-means-clustering|Where should three delivery teams work?|Pick three centres → Assign nearby stops → Move centres and repeat|A river can make a nearby stop hard to reach.
hierarchical-clustering|Can we group songs at different scales?|Compare songs → Join similar groups → Choose broad or narrow groups|An early bad join can persist.
dbscan|Which pickup spots are truly busy?|Count neighbours → Join crowded areas → Flag lonely points|One crowd rule may miss smaller gatherings.
principal-component-analysis|Can one measurement summarize several body sizes?|Compare changes → Find the biggest shared direction → Keep a score|Small differences can still matter for fitting shoes.
gaussian-mixture-models|Can a plant height fit two groups?|Measure heights → Fit overlapping bell shapes → Give each a share|Height alone may never identify the species.
isolation-forest|Which payment looks unusual?|Split amounts and times → Count splits to separate one → Flag quick splits|A rare birthday purchase may be perfectly honest.
hidden-markov-models|Can umbrellas tell us about unseen weather?|Observe umbrellas → Weigh weather patterns → Guess a sequence|Sun umbrellas can mislead a rain detector.
gradient-boosting|How can a second guess repair a first one?|Guess a price → Learn from errors → Add a correction|Too many corrections can chase accidents in the examples.
adaboost|Which letters need more practice?|Sort mail → Emphasize mistakes → Combine many sorters|A wrongly marked example may attract too much effort.
xgboost|What if an order is missing a detail?|Test split choices → Learn where blanks go → Add a correction|Blanks from a new cause can follow the wrong branch.
lightgbm|Can a shop examine fewer possible price splits?|Group nearby prices → Compare groups → Grow a useful branch|Grouping can hide tiny price differences.
catboost|How can a product name help predict returns?|Read earlier orders → Summarize by category → Estimate returns|Using an order’s own answer as a clue would be cheating.
deep-learning|How might a machine recognize a face?|Notice edges → Combine shapes → Compare patterns|Lighting changes can hide learned clues.
multilayer-perceptron|Is a motor acting strangely?|Measure heat and shaking → Blend clues in layers → Estimate risk|A missing measurement can spoil the estimate.
convolutional-neural-network|Where are the spots on this leaf?|Scan small patches → Reuse a pattern → Combine sightings|A patterned background can fool the detector.
recurrent-neural-network|Will the next hour be warmer?|Read a temperature → Update a running summary → Guess the next value|Early readings can fade from the summary.
long-short-term-memory|Which name started this long sentence?|Store a clue → Choose what to keep → Use it later|A poor choice can discard the name.
gated-recurrent-unit|Should a sudden reading replace our old estimate?|Read a sensor → Weigh old and new → Update a summary|Ignoring new readings can hide real change.
autoencoders|What survives squeezing a picture into a few numbers?|Compress → Rebuild → Compare pictures|Small details can vanish.
variational-autoencoders|Can we draw variations of a familiar shape?|Describe a range → Pick numbers in it → Build an image|Similar drawings can look blurred together.
generative-adversarial-networks|Can a picture maker improve by facing a judge?|Make a picture → Judge real or made → Improve both|A maker can learn to repeat one convincing picture.
diffusion-models|Can practice clearing speckles help create pictures?|Add speckles in practice → Learn to undo them → Start from random speckles|A clear image can still show something that never happened.
graph-neural-networks|How does a dot learn about its neighbours?|Connect dots → Share nearby clues → Update each dot|One round alone cannot carry news across a long chain.
mixture-of-experts|Must every helper work on every word?|Read a piece → Choose helpers → Combine their work|Repeatedly choosing one helper can create a queue.
state-space-models|Can we track a sound without keeping every earlier reading?|Hear a sample → Update a summary → Produce a result|A small summary may lose a detail needed later.
gpt|Can a writing assistant describe a chart?|Show chart → Ask about a bar → Read description|Check the actual scale before trusting any number.
claude|Can a helper compare two scanned notices?|Supply pages → Ask what changed → Check cited wording|A faint date may be read incorrectly.
gemini|Which moment in a clip shows rain?|Provide clip → Ask about rain → Check suggested moment|A brief event can be missed.
grok|Will a text continuer always follow a request?|Give an opening → Continue the text → Compare with the request|Practice continuing writing alone does not guarantee instruction following.
llama|Could you run a writing helper on your own equipment?|Choose a size → Load learned numbers → Continue text|A larger version may not fit.
mistral|How could we test a compact text continuer?|Start a story → Produce another line → Check continuity|A short test does not establish long story quality.
mixtral|Can a writer use only some of its helpers per word?|Read text → Choose helpers → Combine clues|Unused helpers may still occupy storage.
deepseek|How might a large writer divide work?|Read a request → Route pieces to helpers → Write a reply|A convincing calculation still needs checking.
qwen|Can the same writer handle two languages?|Ask twice → Compare answers → Check meaning|Success in one language does not establish success in another.
gemma|Can a smaller helper read a picture?|Show a sign → Ask what it says → Compare letters|Tiny print may be missed.
phi|Can a compact helper finish a short note?|Give a sentence → Suggest an ending → Check the facts|A short reply can still contain errors.
bert|Does “bank” mean land or money?|Read both sides → Combine clues → Describe the word with numbers|A description alone does not write a conversation.
roberta|Can changing hidden words improve reading practice?|Hide different words → Predict from neighbours → Compare guesses|Guessing missing words is different from writing a long reply.
t5|Can many jobs use the same writing format?|Name the job → Give a paragraph → Write a summary|A summary can omit a vital exception.
falcon|What follows a news headline?|Supply headline → Continue writing → Verify details|The continuation is no evidence the event happened.
clip|Which caption matches a photograph?|Describe photo with numbers → Do the same for captions → Compare|Even the closest caption can be wrong if all choices are bad.
whisper|What did someone say in a recording?|Provide speech → Recognize patterns → Write words|Background noise can change a name.
classical-ai|Which board move avoids a loss?|List legal moves → Consider replies → Choose a move|Looking only one move ahead can miss a trap.
natural-language-processing|Which letters ask for a refund?|Read messages → Identify requests → Sort mail|“No refund needed” contains the same key word.
computer-vision|How could a camera count bicycles?|Read picture → Locate wheels and frames → Count bicycles|An object behind a wall may be missed.
generative-ai|Can a machine draft a new invitation?|Describe party → Produce a draft → Check date|A missing date may be invented.
small-language-models|Can a phone suggest a reply on its own?|Read message → Use a compact writer → Suggest words|Smaller size alone does not guarantee speed.
vision-language-models|What colour is the cup on the left?|Read image → Match question to objects → Name colour|Swapping left and right changes the correct answer.
multimodal-ai|Who spoke in a film clip?|Watch mouths → Compare sound timing → Match speaker|Sound played late may point to the wrong person.
speech-recognition|Can a machine take dictation?|Hear sound → Find speech patterns → Write words|Two speakers at once can obscure words.
text-to-speech|Can a screen read a story aloud?|Read words → Choose pronunciation → Produce sound|“Read” can sound different in past and present tense.
image-generation|Can words become a new picture?|Describe scene → Build visual patterns → Inspect picture|The right style does not guarantee the right number of objects.
video-generation|Can a drawing appear to move?|Describe motion → Produce successive pictures → Play in order|An object can change shape unexpectedly.
audio-generation|Can a description become a door slam?|Describe sound → Build a changing signal → Play it|A realistic sound need never have been recorded in that room.
robotics|How does a moving toy avoid a wall?|Measure distance → Decide when to turn → Move and measure again|A covered sensor can miss the wall.
recommendation-systems|What should I watch next?|Review past choices → Rank candidates → Suggest one|Shared accounts can mix several people’s tastes.
agentic-ai|How could a helper plan a trip?|Break up the task → Check options → Revise a plan|A plan is not a confirmed booking.
knowledge-graphs|Which continent contains Paris in France?|Find Paris → Follow country link → Follow continent link|Picking a different Paris can change the answer.
embedding-models|Which caption sounds closest to this photo?|Measure picture clues → Measure words → Compare lists|Unrelated measurement systems cannot be directly compared.
fine-tuning|Can a writer learn our letter style?|Show good letters → Adjust learned numbers → Test a new letter|Practising only one style may weaken others.
quantization|Can fewer digits save space?|Choose allowed values → Round numbers → Check changed answers|Close numbers can become identical.
knowledge-distillation|Can a smaller learner copy a teacher’s choices?|Ask teacher → Practise matching scores → Test independently|The learner can copy mistakes too.
ai-evaluation|How do we know practice helped?|Save fresh questions → Compare answers → Study errors|Reusing practice questions rewards memorization.
mlops|Which change broke yesterday’s predictions?|Record examples and settings → Test a change → Watch later results|Missing records make a bad change hard to trace.
llmops|Why did the same question get a worse reply?|Record question and notes → Change one thing → Compare replies|Changing the writer and notes together hides the cause.
ai-safety-and-alignment|Will a helper protect private information?|Define a boundary → Test tricky requests → Check mistakes|Blocking every question also blocks useful help.
postgresql|Can we enrol a student in a course that does not exist?|Find student → Check course → Save link|Without a checking rule a link can lead nowhere.
mysql|Can two buyers take the last shirt?|Check stock → Reserve one → Save the sale together|Separate unchecked changes can oversell.
mongodb|How do we store different details for books and shoes?|Describe item → Keep related details together → Find by name|Inconsistent names can make items hard to find.
redis|Can we avoid looking up a price twice?|Remember price → Reuse it → Refresh later|An old copy may miss a sale.
sqlite|Can my notes work without internet?|Write note → Save locally → Reopen tomorrow|A local file alone cannot update another phone.
instruction-sets|Can every chip read the same commands?|Read code number → Identify operation → Carry it out|Another chip may give the number a different meaning.
threads|Can a page respond while a picture arrives?|Request picture → Take other turns → Show result|Two workers editing one value can disagree.
clock-speed|Do more ticks always finish a job sooner?|Count ticks → Compare work per tick → Check total time|Waiting for data can waste ticks.
processor-families|Which laptop will finish my job faster?|Read full names → Compare actual tasks → Check power use|A brand alone cannot predict speed.
chip-fabrication|How do millions of switches fit on a chip?|Pattern a surface → Build thin layers → Test connections|A tiny defect can break a path.
data-structures|Which print job goes first?|Join the back → Wait in order → Leave from front|An urgent job waits too unless the rule changes.
algorithms|Can I find a book without checking every shelf?|Check middle number → Discard half → Repeat|Unsorted shelves break this shortcut.
mobile-apps|What happens to a note typed underground?|Save on phone → Reconnect → Send changes|Another copy may have changed meanwhile.
distributed-systems|How does a busy shop share work?|Receive orders → Divide jobs → Combine updates|Two machines can temporarily disagree about stock.
devops|How can we change an app safely?|Test change → Release carefully → Watch for errors|Tests can miss situations seen by real users.
virtual-machines|Can one machine act like two?|Share real parts → Give each a separate workspace → Run two systems|Both still depend on the same physical machine.
embedded-systems|How does a heater know when to stop?|Measure warmth → Compare with target → Switch off|A broken reader can report the wrong temperature.
data-engineering|Can we add sales from different shops?|Collect receipts → Match units → Combine totals|Counting the same receipt twice inflates sales.
data-science|Did a discount really help?|Compare days → Check other changes → Estimate effect|A holiday can also increase sales.
high-performance-computing|Can many computers predict weather together?|Divide map → Calculate local changes → Share border readings|Slow sharing can cancel the benefit of extra workers.
`.trim().split('\n').map(row=>{const [id,...v]=row.split('|');return [id,v]}))
