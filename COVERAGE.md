# Cortex • Educational coverage

18 December 2026. Per-row structural checks A introduction present, B exact-name entry, C title present, D linked targets, E named captions, F core explanation fields, G scene mapping, H example present, J limitation present, K valid quiz key, N catalogue membership. These checks do not certify comprehension. I accuracy and L accessibility need separate review. M branding is checked file by file. Evidence: tests/education.mjs and tests/validate.mjs.

{"pass":3292,"fail":[],"skipped":0,"lessons":227,"steps":1100,"records":146,"families":17,"unpublished":344,"models":23}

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
|hardware|Sensors|Problem → Input → Method → Result → Check|input-output|Electronics turn a change into a voltage. A circuit can compare that voltage to a threshold, or a converter can turn it into a number. A controller reads the result and applies a rule.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Microcontrollers|Problem → Input → Method → Result → Check|input-output|The processor repeatedly reads the number, checks a limit and sets an output pin. A driver circuit uses the small control signal to switch power to a pump.|Pass|Shared process illustration. Needs individual visual and depth review.|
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
|hardware|ROM|Start here → Set up → Follow the change → Check the result → Test the limits|motherboard|On reset the processor begins at a predefined address. Hardware maps that address to the first code. Those instructions prepare working memory and locate more startup software.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|HDD|Start here → Set up → Follow the change → Check the result → Test the limits|ssd|The controller maps a requested block number to a physical location. The arm seeks the track. Rotation brings the sector, a small region holding data, under the reader. Electronics recover and check the bits.|Pass|Shared process illustration. Needs individual visual and depth review.|
|hardware|Buses|Start here → Set up → Follow the change → Check the result → Test the limits|motherboard|In a simplified shared bus, a controller grants a turn, puts the sensor address on wires and signals a read. The selected device supplies data and signals completion. Other devices must stay off the shared data wires.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Machine code|Start here → Set up → Follow the change → Check the result → Test the limits|instructions|The shell locates a utility. The operating system maps its executable file into a process. The processor fetches instruction bytes, decodes which operation and operands they specify, and changes registers or memory.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Assembly|Start here → Set up → Follow the change → Check the result → Test the limits|machine-code|The assembler recognizes ADD, encodes the two register numbers and writes instruction bytes. A linker can then join pieces of code and resolve references to functions in other files.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Bytecode|Start here → Set up → Follow the change → Check the result → Test the limits|interpreter|An interpreter reads each operation. Push places a number on the stack. Add removes the top two, combines them and puts the sum back. The interpreter itself runs native machine instructions.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Runtime|Start here → Set up → Follow the change → Check the result → Test the limits|bytecode|The runtime can request memory from the operating system, arrange list elements and record a length. Library code converts that length to characters and writes them to an output stream.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|JIT|Start here → Set up → Follow the change → Check the result → Test the limits|runtime|A runtime counts executions and observes the types of values. If it expects numbers, it can generate a fast numeric path with a check that falls back when a different type appears.|Pass|Shared process illustration. Needs individual visual and depth review.|
|software|Garbage collection|Start here → Set up → Follow the change → Check the result → Test the limits|runtime|A tracing collector begins from live references such as active variables. It follows links and marks reachable objects. Unmarked storage can be reclaimed. Some collectors move survivors together to reduce gaps.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Packets|Start here → Set up → Follow the change → Check the result → Test the limits|networks|The sender forms pieces of 1,000, 1,000 and 500 bytes. Each gets its own header. A router examines destination information to choose where to forward the packet.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Bandwidth|Start here → Set up → Follow the change → Check the result → Test the limits|packets|Multiply file bytes by eight to get bits. Divide that quantity by bits per second. The units cancel to seconds. The slowest link on a path sets an upper bound.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Latency|Start here → Set up → Follow the change → Check the result → Test the limits|bandwidth|Add both directions for a 70 millisecond network round trip. Add another 20 milliseconds if the server must compute the response. A long queue at a router can increase either journey.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|IP address|Start here → Set up → Follow the change → Check the result → Test the limits|packets|The computer compares the destination with its local network routes. For a local destination it can send directly across the local link. For a distant one it sends to a router, a gateway to other networks.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Routing|Start here → Set up → Follow the change → Check the result → Test the limits|ip-address|For destination 192.0.2.7 both rules match. The more specific prefix wins. The router sends the packet through that interface toward the next hop and reduces the packet’s remaining hop allowance.|Pass|Shared process illustration. Needs individual visual and depth review.|
|web|Ports|Start here → Set up → Follow the change → Check the result → Test the limits|ip-address|The reply reverses the direction. The operating system examines the protocol, addresses and port numbers and finds the corresponding connection. A second browser connection can have a different local port.|Pass|Shared process illustration. Needs individual visual and depth review.|

## Current gaps by domain

### Computing & Hardware

CPU generations · x86 · ARM · Intel HX · RTX · NPU · BIOS · UEFI · Integrated circuits · Microprocessors · Hypervisors · Emulation

### Programming & Software

C · C++ · Rust · Go · Kotlin · Swift · PHP · C# · SQL · OOP · Functional programming · Procedural programming · IDE · VS Code · Debugger · SDK · Libraries · Frameworks · Dependencies · Modules · Packages · Requirements · Design patterns · Debugging · Refactoring · Documentation · Technical debt

### Internet & Web

ISP · UDP · HTTP · HTTPS · Sockets · VPN · Proxy · NAT · OSI model · Browser · Domain name · URL · Rendering · Cookies · Sessions · HTML · CSS · React · Vue · Angular · Next.js · DOM · State management · Responsive design · Server · Business logic · FastAPI · Django · Flask · Express · Spring Boot · REST · GraphQL · RPC · gRPC · WebSockets · Webhooks · JSON · Request · Response · Endpoint · Status codes · API keys · Browser extensions · Web scraping · Local storage · Service workers · Caching · PWA · Developer tools · Flutter · React Native · APK · App distribution · Electron · Tauri · CLI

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
- Sensors — https://docs.arduino.cc/learn/microcontrollers/analog-input/
- Microcontrollers — https://docs.arduino.cc/learn/microcontrollers/analog-input/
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