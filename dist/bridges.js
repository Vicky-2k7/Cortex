export const bridges=Object.fromEntries(`
laptop|Even while the screen is dark, a tiny controller can listen for the power key. It turns on supply paths called rails. Startup instructions check the parts, then a loader brings the system’s main program into working memory.
cpu|Try 2 + 3. Fetch means find that instruction. Decode means recognize “add”. Two tiny storage slots supply 2 and 3. The calculation circuit produces 5 and saves it in another slot.
motherboard|Open a photo. A storage controller, a circuit that manages the drive, moves its bytes into working memory. The processor reads them and graphics hardware prepares the image.
keyboard|Imagine keys at row 2, columns 1 and 2. Pressing A connects one row to one column. The keyboard checks the grid and sends a code. Your typing settings turn that code into a letter.
gpu|A pixel is one tiny coloured square. A lane is a place to do one calculation. Eight lanes can colour eight independent squares per round. For 96 squares, count twelve rounds.
ram|Think of a drawer cabinet. A bank is a group of drawers. A row holds many tiny stored values. A read circuit detects a weak electrical difference to tell 0 from 1 and restores the values.
ssd|Your drawing becomes numbered pieces. The drive maps those numbers to groups of cells called pages. Stored charge changes the voltage needed for a cell to conduct. Reading that difference reveals the saved pattern.
battery|The cells work together at the same time. The steps separate their roles. Voltage is the electrical push between two points. Current flows through a complete path.
cooling|Heat crosses a thin material filling the gap between the chip and metal fins. Air carries heat away. If heat builds up, the chip can slow down to protect itself.
cpu-cores|Two photos can be edited separately. But if you crop one photo and then sharpen the cropped result, the second job must wait. More workers cannot remove that dependency.
alu|An operand is a number you start with. Add 1 and 1 in binary. The ones place becomes 0 and a carry puts 1 in the twos place. The result 10 means two.
registers|Slot A keeps 2 and slot B keeps 3. Both feed a separate arithmetic circuit. That circuit adds them. Slot C holds 5. The storage slots do not add.
cache|Look for book 7 on your desk, then a shelf, then in the library. These are like fast storage levels L1, L2 and L3. Stop when found. A nearby copy can save the next trip.
transistor|In this switch a control called the gate creates an electrical influence through an insulating layer. It attracts mobile charges that open a path between two other contacts.
logic-gates|Try 0 and 1. AND gives 0 because only one switch is on. OR would give 1 because one switch is enough.
binary|From right to left, double the number of counters each light represents. One, two, four, eight. Switching on four and one gives five. A small ₂ marks base two.
programming-languages|A person writes “add 2 and 3” using exact rules. A translator or reader processes it. A runtime supplies the tools needed while it runs. The processor carries out the tiny operations.
compiler|Read 2 + 3 as three pieces. Parsing checks how they fit together. The compiler can translate that expression to an add operation or work out 5 in advance.
internet|Your photo travels in small addressed bundles called packets. Each stop, called a hop, passes them toward the next network. A working Wi-Fi link alone cannot guarantee delivery beyond your home.
dns|A resolver is the lookup helper. It can ask other computers for the address and save a copy with an expiry time. Visiting again before expiry can skip the longer search.
api|Your weather app asks the weather service for Hyderabad. The endpoint is the address for that particular operation. The reply might say 27°C or “city not found”. These are examples.
frontend|Tap a counter to change 2 to 3. The browser redraws the number. That is rendering. A weather button may also need a remote reply before it redraws.
backend|Two people request seat 7. A server checks that the request is allowed and reserves the seat in one protected operation. The next request sees that the seat has gone.
database|A row is one book’s record. A column is one kind of detail, like title. An index maps book numbers to records so looking up 42 can skip checking every title.
neural-network|Follow one unit first. Input 2 times weight 0.5 plus an extra amount called bias, initially zero, gives 1. A layer is a group of units. The calculator demonstrates only one.
embeddings|Imagine cat at (1,1), kitten at (1,2) and bus at (9,8). Nearby points suggest a connection. A trained system learns coordinates from examples. These invented points illustrate distance only.
vector-database|A vector is a list of numbers. Put a question at position 4 on a toy line. Passage A is at 5 and B at 9. A is closer by this rule. Actual search can compare many dimensions.
rag|AI means software that can recognize patterns or produce text. A large language model (LLM) predicts pieces of text. Retrieval finds notes, augmentation adds them to the question, and generation writes an answer. This lab shows a quotation in place of a writer.
deployment|A saved file stays on your computer. A commit records a version. A build prepares files for use. A host makes the checked copy reachable from a second device.
docker|A Docker image is a packed template. Start it twice to get two running copies called containers. They share the host’s core operating software, called a kernel. Stopping one leaves the template intact.
git|Save “She went home.” On a branch, a name tracking a separate line of edits, change home to school. The main version keeps home until you combine the changes.
encryption|XOR means keep a bit when the mask is 0 and flip it when the mask is 1. Flip 0 to 1 and flip it again to recover 0. This fixed mask is a teaching trick and offers no real protection.
authentication|After sign-in a session lets the service recognize later visits for a limited time. It can expire. Proving who you are still does not give permission to view another student’s marks.
typescript|A type describes what kind of value you have. A number 12 can be added to 3 to make 15. Text “12” joined with “3” makes “123”. The checker can warn before this mix-up.
javascript|A tap is an event. A handler is a piece of the program that responds. It can update a local count immediately or request tomorrow’s weather from another computer.
python|Take two photos named trip and park. A program can apply the same naming rule to both, producing 01-trip and 02-park. Python software reads and runs that rule.
java|A compiler turns your library rule into bytecode, instructions for a software reader called the Java Virtual Machine. Compatible readers on different computers can run that rule.
llm|Try “The sky is …”. A model might choose blue or dark. A token is a word or piece of a word represented by a number. Each new choice changes the clues for the next one.
ai-agents|A model can suggest checking a calendar. The surrounding program checks access and asks the calendar for free times. Reading availability gives no permission to book an appointment.
cloud-computing|A remote computer is a machine somewhere else. Uploading a file sends it a copy. Disconnecting can make that copy unreachable while the original remains on your device.
operating-systems|An app asks to read a photo. The kernel, the trusted part of the operating system, checks access before providing the file. Denial protects other people’s work.
iot|A sensor measures soil moisture. A small computer reads the number. If it falls below a chosen limit, an app can remind you to check the pot. Check the time of the reading too.
blockchain|A hash is a short calculated fingerprint. Editing an old page changes its fingerprint and breaks the next page’s reference. Agreement rules decide which history participants accept.
semiconductor|A missing electron leaves a vacancy called a hole. As nearby electrons fill the gap, the vacancy appears to move. Adding selected atoms changes how many charges can move.
router|Imagine roads labelled 1–99 and 40–49. For house 42 the narrower matching range wins. Routers compare matching starting bits of an address in a similar way.
switch|A frame is a local delivery envelope. A port is a cable connection here. When A speaks, the switch learns A’s port. Later messages for A can go there directly.
tcp|SYN starts a connection and shares a starting number. ACK acknowledges receipt. Picture “Can we talk?”, “Yes, can you hear me?” and “Yes”. Later numbers let the receiver notice missing pieces.
website|A browser reads the web address, finds the server and sets up protected communication. It requests the page, collects pictures and draws them. The protocol names describe different rules for these jobs.
firewall|A network port is a numbered service entrance. This invented rule lets messages addressed to 443 pass and drops 80. Permission to pass does not prove the message is trustworthy.
scheduling|Pause task A after counting to 3. Let B run. Save where each stopped so A can resume at 4. Switching takes time too.
virtual-memory|A program’s address is like a locker number on a private map. A page is a group of addresses. If a valid page is absent the system can supply space and retry. An illegal request is different.
memory-management|Reserve lockers 1 to 3. Put a book in the first. Release the lockers when finished. An allocator keeps track of space. A reservation need not occupy physical space immediately.
file-systems|A folder entry points toward information about a file. These details are metadata. They help locate the groups of stored bytes that the photo viewer needs.
system-calls|User space is where ordinary apps run. Kernel space is where trusted system code runs. A system call carries a request across that boundary and returns a result or refusal.
interpreter|Start at zero. Read “add 2”, then “add 3”, then “show”. The total moves from 0 to 2 to 5. Dispatch means choosing which action the current instruction needs.
transformer|In “Mira opened the box because it was heavy”, the word “it” probably points to the box. Attention lets word pieces borrow clues from other pieces. A causal mask hides future pieces while predicting.
training|A guess of 1 misses a target of 4 by 3. Squaring that miss gives 9. This example halves it to 4.5. The loss measures error. A gradient shows which direction changes it.
inference|A learned rule might double a number and add one. An input of 3 becomes 7. Change the input to 4 and get 9. The rule remains the same.
backpropagation|If turning a dial changes the answer, it can also change the error. A derivative measures that sensitivity. The chain rule combines sensitivities along a path. Updating the dial is a separate step.
attention|A query describes what is sought. Keys help decide which pieces match. Values carry their information. Softmax turns match scores into shares that add up to one.
ai|A classifier chooses among named groups. A score shows how strongly a model favours a group. It can strongly favour “dog” for a cat. Test it with examples it has never seen.
quantum|At zero degrees the example gives 0 each time. At 90 degrees either answer is equally likely. Repeating the experiment means preparing the state again before each measurement.
networks|Your worksheet travels in local envelopes called frames. A switch forwards them toward the printer. A different printer on the same network does not need to print a copy.
video|A buffer is a queue of future pictures and sound. Compression packs them into fewer bytes. Decoding turns those bytes back into playable material. If the queue empties the video pauses.
assistant|Ask “Why rain?” The app sends the question, the service divides it into pieces, and a model predicts reply pieces. The app combines those pieces into text on screen.
game|Steer left. The processor updates the car’s position. A texture is a picture applied to a shape. Graphics hardware uses shapes and textures to draw the next frame.
`.trim().split('\n').map(s=>s.split('|')))
Object.assign(bridges,{
 'mobile-apps':'An app is a program for a job like taking notes. A phone may lose its connection halfway through that job. Keeping a local copy lets you continue and send the change later.',
 'distributed-systems':'One computer can become busy or stop responding. Several computers can cooperate on one service. Their hardest job is agreeing about changes when messages arrive late.',
 devops:'A program can work on its author’s computer and fail for everyone else. Development and operations teams share tests and release tools so a change can be checked, observed and reversed.',
 'embedded-systems':'A washing machine needs a small computer devoted to reading switches and controlling parts. Embedded means the computer sits inside a larger device.',
 'data-science':'Suppose sales rise after a discount. Was the discount responsible, or was it a holiday? Data science uses recorded evidence to separate possible answers and say how uncertain they are.',
 'data-engineering':'If one shop reports kilograms and another reports grams, adding the numbers gives the wrong total. Data engineering turns separate records into a dependable shared collection.',
 'data-structures':'Imagine books in a stack and people waiting in a line. Both store things in order, but the item that comes out first is different.',
 algorithms:'A recipe tells you which action to take next. An algorithm is a precise method for solving a kind of problem, such as finding a name in a sorted list.',
 'virtual-machines':'A single computer can give another operating system a set of pretend devices. Real hardware still does the work. The guest sees a computer of its own.',
 'high-performance-computing':'Picture dividing a map among many people. Each can work on one region but neighbours must exchange information about shared edges.',
 robotics:'A robot connects sensing to action. A sensor measures what is nearby, a controller decides what should happen and a motor turns electrical energy into motion.',
 'machine-learning':'A shop wants to know how much bread to bake tomorrow. Instead of giving a computer every rule, show it earlier days and how much sold. The rule it learns is called a model.',
 'linear-regression':'Put one dot on a graph per house. Move right for a larger house and up for a higher price. A straight line through the general trend lets you estimate the price at another size.',
 'logistic-regression':'A message can be spam or wanted. Count clues, such as repeated offers. A rule gives each clue a weight, adds the results and turns that total into a score from zero to one.',
 'random-forest':'A decision tree is a chain of questions. Imagine several judges using different questions about the same delivery. A forest combines their estimates instead of relying on one judge.',
 'decision-trees':'Think of a guessing game. Each question sends you along one branch. When there are no more questions the final box gives a prediction. The computer learns useful questions from old examples.',
 'gradient-boosting':'Start with a rough price. If a house worth 100 was estimated at 80, the remaining error is 20. Learn to correct a portion of the error, then try again.',
 'quantization':'Imagine a ruler marked only in whole centimetres. It needs fewer possible readings than a fine ruler, but two slightly different lengths can look the same. A model can store its learned numbers in fewer levels too.',
 'principal-component-analysis':'Measuring height and arm span gives two clues that often change together. A new measuring direction can capture much of that shared variation in one number.',
 'support-vector-machines':'Draw a line between two groups of dots. Of the lines that separate them, prefer one that leaves room on both sides. The closest dots help decide where the line goes.',
 'k-nearest-neighbors':'Find nearby houses that already have prices. Here nearby means similar on the measurements you chose. The letter k tells you how many examples get a vote.',
 'k-means-clustering':'Imagine moving two pickup points to serve a street. Each home chooses its nearest point. Each point moves to the average position of its homes. Repeat and watch the groups settle.'
})
