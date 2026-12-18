import compiled from './compiled.js'
export function python(index=0){
 const sample=compiled.examples[index]
 return [
 ['Save the program','Editor','You write instructions in a text editor such as VS Code. Saving creates a file that the interpreter can read.','Text in the editor','demo.py',sample.source],
 ['Press Run','Launcher','The editor starts the selected Python program and gives it the file name. The terminal equivalent depends on your installation.','demo.py','Running CPython process','python demo.py'],
 ['Read the file','File reader','The operating system supplies the file bytes. Python decodes them into text, usually using UTF-8.','File bytes','Source characters',sample.source],
 ['Find the pieces','Tokenizer','Like separating words and punctuation, the tokenizer groups characters into pieces called tokens. Look for a name, parentheses and a value.','Characters','Tokens',sample.tokens],
 ['Find the structure','Parser','The parser checks grammar. A tree groups related pieces. A Call node means “run a function”. Its arguments are the values you give it.','Tokens','Abstract syntax tree',sample.tree],
 ['Compile','CPython compiler','The compiler creates a code object with small instructions called bytecode. The listing below shows the outer program. Functions have their own code objects.','Syntax tree','Bytecode',sample.bytecode],
 ['Run instructions','Python virtual machine','The interpreter follows the instructions. It looks up names, works out argument values and calls print. A missing name can stop execution here.','Bytecode','Call to print'],
 ['Use memory','Memory manager','The running interpreter keeps intermediate values in memory. A name can refer to a Python object, such as a number or a string. This happens throughout execution.','Python objects','Value to display'],
 ['Do the physical work','Processor','The CPU runs the machine instructions of the interpreter while it handles each Python operation. This work overlaps all earlier stages.','Machine instructions','Updated values in memory'],
 ['Send the result','Output stream','print turns the value into text and adds a line break. Standard output is the usual destination. It can also point to a file.','Text','Output stream'],
 ['Deliver the bytes','Operating system','In this terminal example, a buffer can briefly hold output before the system delivers it to the terminal.','Buffered bytes','Terminal input'],
 ['See the answer','Terminal','The terminal chooses a shape for each character, then the display shows those shapes. Try a different example and predict its output first.','Characters','Visible output',['Hello World','35','12'][index]]
 ]
}
const raw={
 'desktop-applications':`Install|Installer|An installer places the editor and the libraries it needs on disk. A portable application may ship these together without an installer.|Application package|Installed files
Launch|Operating system|Opening the executable starts a process. The loader maps code and required libraries into its memory.|Executable file|Running process
Draw|Window toolkit|The toolkit supplies an editor view and buttons. An event loop waits for typing and clicks.|Interface description|Document window
Edit|Editor|Typing changes a working copy held in memory. Undo history can temporarily keep earlier versions.|Keystrokes|Draft
Save|File system|The editor asks the operating system to write a file. The system checks the folder permissions and reports success or a problem.|Draft|Stored bytes or an error
Recover|Background task|An autosave worker can keep a separate recovery copy while the interface stays responsive.|Recent edits|Recovery data
Update|Updater|A trusted updater checks a release, verifies its origin and can wait until the editor closes before replacing program files.|Verified package|Updated editor`,
 'web-application':`Open the portal|Browser|The browser obtains the address through DNS and makes an encrypted HTTPS connection. A content delivery network may serve cached public assets nearby.|Portal name|Secure request
Render the form|Browser engine|HTML describes structure. The browser builds a tree called the DOM. CSS controls presentation. JavaScript can respond to events, with or without a framework.|Page resources|Interactive form
Sign in|Frontend|The form sends a request to a sign-in endpoint. An API defines what the service expects and how it responds.|Submitted form|Encrypted request
Route|Load balancer|A large portal can distribute requests among several servers. Smaller applications may use a single server.|Request|Selected server
Verify|Authentication service|The service checks identity through a trusted sign-in provider or its own credential checks. Failed attempts do not start a session.|Identity evidence|Verified account
Remember|Session store|The server records a session. The response asks the browser to store a cookie containing an opaque session identifier.|Account|Session cookie
Request marks|Backend|The browser includes the relevant cookie on a later request. The application checks the session and whether this account may view the requested marks.|Request and session|Authorized query
Retrieve|Database|The application requests only permitted rows. A cache must respect the same access boundaries. Separate file storage may hold a document attachment.|Student identifier|Marks
Respond|Web server|The server sends a response. In this example it contains JSON, a text format that describes values using names and lists.|Authorized records|Response data
Paint|Browser|JavaScript updates the document tree. The browser computes layout and paints the marks table.|Response data|Your results`,
 'machine-learning':`Choose a task|Notebook shop|Predict the total bill before checkout. A model is a stored rule. Training finds its adjustable numbers. Inference uses them.|A pricing question|Target in rupees
Collect examples|Notebook shop|One notebook costs ₹2. Record 1, 2 and 3 notebooks with the corresponding bills. Keep 4 notebooks aside for a later test.|Receipts|Pairs (1,2), (2,4), (3,6)
Build a table|Dataset|Use one row per purchase. Separate the number of books, the clue, from the amount paid, the answer.|Receipts|Quantity and total columns
Clean|Quality check|Inspect unexpected units, repeated receipt IDs and missing totals. Two different customers buying the same quantity are valid separate records.|Raw rows|Checked records
Split|Evaluation plan|In this toy exercise use quantities 1 to 3 for training and 4 for validation. Reserve a separate receipt for 5 as a final test. Real projects need many more cases.|Checked records|Three distinct sets
Prepare|Feature design|The useful clue, or feature, is quantity. Convert packs to individual books. Avoid using the final total as a clue because it is unavailable before checkout.|Pack counts|Book counts
Select a rule|Model choice|Try price times quantity plus a fixed fee. A straight line suits a constant price. A discount above ten items could break this assumption.|A simple price pattern|A model with two parameters
Initialize|Starting values|Set the price to 1 and fee to zero. These are guesses. A different algorithm such as a decision tree can learn by splitting examples instead.|Two parameters|Initial rule
Predict|Model|Start with a guess of ₹1 per notebook. Multiply quantity by that guess.|2 notebooks|₹2 prediction
Measure|Loss function|The real bill is ₹4. Square the difference so misses in either direction count.|₹2 versus ₹4|4 squared error
Adjust|Training rule|A small move toward ₹2 per notebook reduces the error. Repeat across the training receipts.|₹1 per notebook|Improved price estimate
Repeat|Epochs|A pass over the training set is an epoch. Update the parameters repeatedly and watch both training and validation results. If they move apart, investigate overfitting.|Updated rule|Candidate model
Check|Validation example|Use the learned price without changing it. A model that learned ₹2 predicts ₹8. Check against the receipt you saved.|4 notebooks|₹8 if the rate is ₹2
Final test|Evaluation|After choosing settings, check the untouched receipt for five notebooks. Compare the predicted total to the actual ₹10. Reusing this receipt to choose settings would weaken the test.|Quantity 5|Final error
Deploy|Shop app|Store the selected weight and bias along with the quantity conversion rule. The checkout app must use the same units as training.|Checked model|Versioned pricing rule
Apply|Inference|Use the frozen rule to quote a new bill. If the shop introduces a bulk discount, this simple rule can fail.|6 notebooks|₹12 at the learned rate
Monitor|After launch|Compare quotes to later receipts. If the shop introduces discounts, track where errors grow and decide whether to update the rule.|Recent receipts|Evidence for a review`,
 gpt:`Intelligence|Task|Here intelligence means performing a task such as answering questions. Fluent output is not evidence of a human experience or consciousness.|A task|A way to judge answers
Rules or learning?|Artificial intelligence|A fixed program could return a saved answer whenever it sees a particular phrase. Machine learning instead adjusts a rule using examples. Both approaches can support AI.|Examples|A rule learned from data
Neural networks|Deep learning|A neuron combines numbers using adjustable strengths called weights. Layers pass their results to later layers. Learning through many layers is called deep learning.|Numbers|Learned patterns
Generative|G in GPT|A search engine can find an existing page. A generative model can construct new text one piece at a time. It can also repeat mistakes or invent details.|A prompt|Candidate text
Pre-trained|P in GPT|During training a model predicts hidden future pieces in examples. The gap between its scores and the observed continuation guides changes to its weights. Later training can improve instruction following.|Practice examples|Learned weights
Transformer|T in GPT|A Transformer is a network design that lets positions exchange information through attention. A model combines a design with its learned values.|Network design and weights|A model ready for inference
Inference|Using the model|Answering a new question uses learned values. Reading your message changes the current context. Ordinary inference does not retrain the underlying weights.|A trained model|A prediction process
Ask|Chat interface|You ask “Why is the sky blue?” The system assembles your message and any allowed context. Actual product internals vary.|Question|Context
Split|Tokenizer|A token is a piece of writing. Each piece gets a number. One word can take several tokens.|Context|Token IDs
Represent|Embedding layer|Each ID selects a row of learned numbers. Position information helps the model distinguish different word orders.|Token IDs|Ordered representations
Relate|Attention|Each position can combine clues from earlier and current positions. The word blue can draw information from sky.|Representations|Contextual clues
Transform|Network layers|Small learned calculations refine these clues. Repeating layers builds a representation useful for predicting what comes next.|Contextual clues|Final representation
Score|Output layer|The model gives possible next pieces scores. A mathematical rule called softmax can turn scores into probabilities.|Final representation|Next-token probabilities
Choose|Decoder|A decoding rule selects a piece, perhaps “Sun”. This is an illustration, not a trace from a commercial model.|Probabilities|One token
Continue|Generation loop|Add that token to the context and repeat until a stop rule applies. Generating plausible words does not guarantee factual accuracy.|Extended context|An answer to verify`,
 website:`Open the shop|Laptop|A browser is a program that displays a site. Entering an address starts the work of finding that site.|Website address|Shop requested
Find the site|Browser|DNS looks up the server’s address. For this example an encrypted HTTPS connection carries the page back. A cached page may need less work.|Site name|Shop page
Click Search|Pointer|The laptop reports a click at a location. The browser works out which button lies there. A keyboard activation can trigger the same action.|Pointer position|Click event
Inside the page|Browser engine|HTML describes the elements. The browser keeps a tree of these elements in memory called the DOM. CSS describes how they should look.|Page elements|Search control
Read the query|Frontend|JavaScript code attached to the button runs. It reads the search box and removes stray spaces. This visible part of the application is its frontend.|Click event|Notebook
Build a request|API client|The site and server agree on a request format. Here the search term is part of a GET request to a resource called products.|Notebook|GET /products?q=Notebook
Carry the request|Network|The browser sends data over the connection. Network equipment forwards packets toward the server. The moving light represents a message, not a literal object.|Encrypted data|Delivered request
Choose a handler|Server|A server is a program that listens for requests. It chooses the code that handles product searches. A busy site might spread requests over several servers.|Request path|Search handler
Check the request|Backend|The backend runs away from your screen. It checks the search text and decides which products this customer may see. Browser checks alone cannot enforce these rules.|Search term|Allowed query
Read the catalogue|Database|An index helps find matching records without scanning the entire list. A small shop could also use a file. This demonstration uses a fixed sample.|Allowed query|Notebook · ₹40
Return the match|Network|The service returns a success code and named values in JSON, a text format programs can read. The browser waits for this reply without freezing the page.|Sample row|200 · Notebook · ₹40
Draw the result|Frontend|The page reads the result, inserts a product entry into the document tree and asks the browser to draw the updated area.|Response|New product card
Back at the laptop|Browser|You see the product and price. The search changed only part of the screen. An empty result, a slow reply and a broken connection should each have a different message.|Updated page|Notebook · ₹40`,
 'mobile-apps':`Install|Mobile operating system|A store distributes a signed package. Native apps use platform tools. Cross-platform apps share code. Hybrid apps can embed a web view inside a native shell.|Package|Installed application
Open|App lifecycle|The system starts or resumes the app. The app can load a saved draft from local storage. Background work is subject to system limits.|Launch event|Visible screen
Take a photo|Camera service|A mobile app asks for permission or lets you choose a photo through the system picker.|User choice|Selected image
Prepare|App|Resize the image for a smaller upload. Keep the original if you need full detail.|Photo|Compressed copy
Upload|API|Send the copy over an encrypted connection. The service checks who is allowed to post.|Image and credentials|Accepted upload
Store|Storage service|Store the image and keep its identifier alongside the post record.|Accepted bytes|Photo ID
Notify|Notification service|A service may send a short alert to a recipient who enabled notifications. Delivery can be delayed.|New post|Alert
Open|Recipient app|When the recipient opens the post, check access again before loading the photo.|Photo ID|Visible photo`
}
export function stages(l,all,index){
 if(l.id==='python')return python(index)
 const lines=raw[l.id]
 if(lines)return lines.split('\n').map(x=>x.split('|'))
 return all[3].map(([name,note],i,arr)=>[name,l.name,note,i?arr[i-1][0]:all[0][0][0],arr[i+1]?.[0]||'Review the result'])
}
export const authored=id=>id==='python'||Object.hasOwn(raw,id)
