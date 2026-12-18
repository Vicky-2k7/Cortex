// A single worked example follows each highlighted stage into the interactive lab.
const scripts={
llm:[
'Type “After the rain, the sky”. That starting text is the prompt. The writer uses it as a clue for what might follow.',
'Split the writing into pieces. The tokenizer looks up an identifying number for each piece. Look up a learned list of numbers for each identifier and include information about order.',
'Layers mix clues from earlier pieces. Attention can bring information about rain into the calculation at sky. The final layer supplies clues for scoring possible continuations.',
'Turn scores into chances and choose a piece, perhaps “ turned”. Add it to the available text and repeat. “The sky turned” suggests different choices from “the sky”. Stop at a stopping token or a length limit.',
'Convert the selected pieces back into text. “After the rain, the sky turned pink” is possible. The model never saw your sky, so check observations before treating it as a report.'
],
api:[
'Tap “Show weather”. The part of the app you see is the frontend. It needs information kept elsewhere. Here we use a web API. Some APIs connect programs on the same machine.',
'An application programming interface (API) is an agreement about how to ask and what can come back. The app sends a city name to an agreed address called an endpoint.',
'The backend is the part handling the request out of sight. It checks whether the city was supplied and whether the caller has permission. A bad request can end here with an explanation.',
'The server may ask a database, an organized store of information, for the latest reading for that city. Another service could supply it instead.',
'The reply carries a result or an error. The app turns the result into a temperature on screen. An error means the reading is unavailable, not that it is zero.'
],
docker:[
'Your weather app uses extra pieces of software called dependencies. If a second computer lacks one, the app may fail even with identical instructions.',
'Build an image containing the app, its dependencies and startup settings. This is a reusable package. It still needs a compatible system to run.',
'A runtime is software that starts the packaged program. It gives the running process its own view of files and other resources while sharing the host system’s kernel.',
'Start two containers from the same image. Each can make separate changes. If you remove one, files written only inside it disappear. Use separate lasting storage for work you need to keep.'
],
quantum:[
'Prepare the qubit so that a reading now would give zero. This is the starting state for each trial.',
'A rotation changes the balance of the two possibilities. Imagine a dial. In this example a half turn around the Y axis changes a certain zero to a certain one. The dial describes the mathematics. Nothing needs to spin physically.',
'Read the qubit in the zero or one basis, meaning those are the two answers the instrument distinguishes. A reading can change the state. Reading a certain zero this way leaves it zero.',
'Prepare the starting state again for each trial. A quarter turn gives equal chances, although a short run may look uneven. For an ideal Y rotation through angle θ from zero, the chance of one is sin²(θ/2). Take the sine of half the angle and multiply it by itself.'
],
transformer:[
'Take “The bat flew”. Replace each piece with its embedding and supply order information. Without order, “dogs chase cats” could be confused with “cats chase dogs”.',
'Each piece makes a query, a list describing what it seeks. Compare it with keys, lists describing what pieces offer. A causal mask is a rule hiding future positions in a text generator. A reader that sees a whole sentence may instead look both ways.',
'Turn the allowed scores into shares adding to one. Multiply each piece’s message, called its value, by its share and add the results. This lets “flew” draw information from “bat”.',
'Keep the old clues by adding them back along a shortcut called a residual path. A feed-forward network changes each position’s numbers separately. Repeating these operations builds richer clues.',
'For a text generator the last position helps score possible next pieces. Other transformers can supply descriptions for a search system instead of continuing the sentence.'
],
'neural-network':[
'Suppose we want to find spotted leaves. Each small patch supplies clues, such as how dark or round a mark is. Describe each clue using a number.',
'A hidden layer is a group of calculations between the input and output. Multiply each clue by a learned weight. Add the results and a starting amount called a bias. For example, 2 × 3 plus 1 gives 7.',
'A rule can keep positive sums and turn negative ones into zero. The next layer can then combine several local marks into a pattern. The numbers come from practice with examples.',
'The final calculation gives a score for a spotted leaf. Compare with marked examples the network never practised on. A shadow can resemble a spot.'
],
'operating-systems':[
'Tap Save in a drawing app. The drawing is still in working memory. You need a copy that remains after power goes off.',
'The app asks the operating system to write a named file. A file is a collection of data kept together. A system call is a controlled way to ask the kernel for work.',
'The kernel checks permission and uses the file system, the rules that organize names and stored data, to find space for the drawing.',
'A driver sends instructions to the storage device. Some systems temporarily hold the data in memory before finishing the write.',
'The app receives a result. An accepted write may still be waiting to reach lasting storage. A separate request can ask the system to finish saving before reporting success.'
],
'cloud-computing':[
'Write a note on your phone. To open it later on a second device, ask the notes service to keep a copy.',
'The phone breaks the message into packets. Network equipment forwards them towards the computers running the service.',
'A server checks who you are and whether you may edit that note. It can reject the request before saving anything.',
'The service writes the new version to storage. It may keep additional copies to survive a machine failure. Copies can also repeat an accidental deletion.',
'The service reports the result. A second phone can request the saved version. With a broken connection, the first phone might still have a change waiting to send.'
]}
export function applyScripts(byId){
 for(const [id,lines] of Object.entries(scripts)){
 const steps=byId[id].steps
 if(steps.length!==lines.length)throw Error('Review steps for '+id)
 steps.forEach((s,i)=>s.note=lines[i])
 }
}
