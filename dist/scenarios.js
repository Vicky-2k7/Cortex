export const lessonsByExample={
terminal:`How does typing mkdir Projects create a folder?
In a graphical user interface you click New Folder. A program interprets the click and asks the operating system to create a directory, another name for a folder. A command-line interface lets you describe that same job in text. Text is especially useful when you want to repeat a job or share exact instructions.
The terminal is the window that carries your keystrokes and displays replies. The shell is the program that interprets what you type. Bash and Zsh are common on Unix-like systems. Windows Command Prompt uses CMD syntax. PowerShell can pass structured objects between commands. Windows Subsystem for Linux (WSL) lets you use a Linux environment alongside Windows. This example follows Bash on Linux.
Keys|You press letters, a space and Enter. The keyboard reports key events rather than a request to make a folder.
Operating system|Input drivers and the desktop route the events to the focused terminal window.
Terminal|The terminal translates the events into characters. You can run different shells in the same window.
Shell|Bash receives the line through a terminal channel. Pressing Enter submits the line for interpretation.
Parse|mkdir is the command name. Projects is its argument. An option such as -p changes the behaviour. A path names a location. This relative path starts in the current working directory.
Locate|The shell checks for a built-in action or other matching command. In this example it finds an external program using PATH, an environment variable listing directories to search.
Run|The shell starts a process, a running instance of the program. The program requests a directory through a system call, the controlled way to ask the kernel for help.
Permission|The kernel checks access to the parent directory. Creating a folder normally requires permission to write and to traverse it. An existing name can also prevent creation.
File system|The file system creates a directory entry and records its details. The new folder can be empty and still take space for bookkeeping.
Processor|Throughout this sequence the CPU executes machine instructions for the shell, program and kernel. No circuit interprets the English word Projects.
Memory and storage|The system may hold changes in memory before writing them to the drive. An item can appear in a listing before every changed block reaches storage.
Prompt|On success mkdir often prints nothing. The program returns exit code zero and the shell displays its prompt. A nonzero code signals a problem. Use ls to check the folder.
~A program can read standard input and send results to standard output. Standard error carries diagnostics separately. In Bash a pipe passes output to another program, as in ls | sort. Redirection changes where a stream goes. For example, a single greater-than sign sends output to a file and can overwrite it. CMD may handle mkdir internally instead of launching a separate program.`,
api:`How does a weather app find the temperature in Hyderabad?
A program is a set of instructions. A weather app can draw a screen, but it cannot measure air across a city by itself. It needs information from another program. Reading that program’s private memory would be unreliable and could expose unrelated data.
An interface is an agreed way to ask for something. An application programming interface, or API, describes the requests software accepts and the answers it returns. This simulated service uses HTTP, a set of rules for requests and replies. Other APIs can be functions inside a single computer.
Capture|The frontend is the part you interact with. It reads the city from the field when you press Search Weather.
Prepare|The address, or URL, points to an endpoint such as /weather. GET is the HTTP method used to read data. The text after the question mark supplies a query parameter. A header can request a particular format. This GET has no body. Other requests can put data in a body.
Send|A network carries the request. A broken connection may prevent any reply, so there may be no HTTP status code at all.
Receive|The service routes the request to a handler, a function responsible for weather searches. Authentication can check a caller using a credential such as an API key. This example uses no real key.
Validate|The handler checks whether the city is present and supported. A service can also set a rate limit, a cap on requests over a period. Too many requests can produce status 429.
Look up|The backend does the work behind the screen. Here it reads a small local sample. A real service might use recent instrument readings, another service or a database. A database is optional.
Encode|The service packages named values in JSON, a text format. The status code tells the app whether the request succeeded. Here 200 means success.
Return|The reply travels back. A service that is temporarily unable to answer can send 503. That differs from a network failure with no reply.
Interpret|The frontend checks the status before reading values. It converts JSON into data and checks that the temperature and unit are present.
Display|The app displays the selected city and temperature. It should never leave an earlier result on screen as though it answered a failed search.
~Try a city outside the sample list, then simulate a lost connection. Only the first case produces a reply from the service. The request inspector uses a fictional host and example temperatures.`,
video:`What happens when I press Play on a YouTube video?
Video is a sequence of still pictures called frames, usually accompanied by sound. Storing every colour of every frame separately would use a huge amount of space. A codec is a method for compressing these pictures and decoding them again.
This model shows one common streaming design. The numbers describe a simulated connection. No video is downloaded.
Prepare|An origin server stores versions at different bitrates. A bitrate describes how many bits one second of media typically needs. A codec can save space by describing changes between frames.
Locate|The player asks for a playback description listing available versions and short segments. DNS helps the browser turn a service name into a network address.
Deliver|A content delivery network, or CDN, keeps copies at many locations. A nearby copy can shorten the wait between requesting a segment and receiving its first bytes. That delay is part of latency.
Transfer|The player requests consecutive segments over a connection. Bandwidth limits how many bits the link can carry per second. Other traffic can reduce your share.
Buffer|The player stores a little playable time ahead of the picture you see. If each second brings two seconds of media, the reserve grows while you watch.
Adapt|When delivery slows, the player can request smaller segments of a lower-quality version. Fewer bits per second mean the same connection carries more seconds of video.
Decode|The decoder turns compressed bytes into frames and audio samples. Timestamps tell the player when each should appear so speech and movement stay together.
Recover|If the reserve reaches zero, playback waits while more data arrives. The model resumes after two seconds have accumulated.
~A faster link helps sustained delivery. Lower latency helps the first frame appear sooner. Neither guarantees smooth playback if the device cannot decode frames quickly enough.`,
iot:`Can a plant pot decide when to water itself?
An ordinary electronic timer can switch a pump on every morning. A connected device can also share readings with other computers. The Internet of Things (IoT) describes physical objects that exchange data through networks.
The pot can make its watering decision locally. Its network connection lets you check the pot when you are elsewhere. A lost connection should not turn a dry plant into a forgotten one.
Soil|Water evaporates and roots absorb moisture. A reading taken yesterday may no longer describe the soil.
Sensor|A sensor responds to a physical condition. A moisture probe responds to properties of soil affected by water. A microphone responds to sound, a light sensor to brightness and a thermometer measures temperature.
Signal|Electronics turn the probe response into an electrical signal. A converter can express voltage as a number. Calibration relates numbers to soil conditions. Here the scale is illustrative.
Controller|A microcontroller is a small computer with a processor, memory and connections for devices. It reads the number periodically.
Interpret|Software checks the reading and compares it with a chosen threshold. A disconnected sensor needs separate fault handling.
Decide|Below 35 percent the example requests a short watering pulse. At or above the threshold it waits. A real design would limit run time and measure again.
Network|When connected, the pot sends the reading in a message through a router. A network is the path computers use to exchange these messages.
Cloud|A remote computer can save readings over time. This makes a week-long chart possible without keeping every reading on the controller.
Dashboard|The application turns numbers into a gauge and a plain-language description. A remote display should mark unavailable readings instead of inventing current data.
Notify|A remote service can send an alert if the pot needs water. This feature depends on the connection.
Actuator|A driver circuit switches power to the pump. The pump is an actuator because it turns a control decision into physical movement of water.
~Try disconnecting the network and lowering moisture. The local decision still changes. The remote dashboard has no fresh reading. That distinction matters whenever a device has to keep working offline.`,
ai:`How can a computer tell a cat from a dog?
In computing, intelligence describes an ability such as recognizing an object or choosing an action. A traditional program follows rules someone wrote. A rule such as “pointed ears mean cat” fails for many dogs. Artificial intelligence includes rule systems as well as methods that learn patterns from examples.
An image is a grid of coloured dots called pixels. A dataset is a collection of examples. A label supplies an expected answer. Our small classifier reads brightness in two regions of simplified pixel drawings. It cannot recognize real pets.
Collect|Gather different pictures with known labels. If every dog is outdoors, a model might learn grass instead of anatomy.
Prepare|Convert pictures to comparable grids. Reserve separate pictures before training. Otherwise checking memorized pictures can give a misleading result.
Features|A feature is a measured clue. This example uses the fraction of dark pixels at the top and bottom. The label stays separate from the input.
Predict|A model is a stored calculation with adjustable numbers called parameters. Each weight sets the influence of one clue. A bias shifts the starting score. A curve converts the score to a value between zero and one.
Compare|Use one for dog and zero for cat. A prediction near one for a cat is a confident mistake.
Loss|Loss measures how costly the mistakes are. This example uses cross-entropy, which penalizes a confident wrong answer more than an uncertain one.
Update|A gradient tells us which way each weight changes the loss. Move each weight a small distance in the opposite direction. Only training examples influence that update.
Repeat|One pass over the training pictures is an epoch. Run several and compare the starting and ending loss.
Evaluate|Check held-out drawings without updating the weights. A lower training error alone does not establish performance on new pictures.
Inference|Choose another drawing and use the learned weights to predict its class. This is inference. The stored rule remains fixed until another training step.
~Classification selects among known labels. Generative systems construct new text, code, images, audio or video. A multimodal model works across forms such as pictures and words. Producing convincing output does not establish human-like awareness or guarantee that an answer is true.`
}
export function scenario(id){
 const value=lessonsByExample[id];if(!value)return
 const [q,intro,more,...lines]=value.split('\n'),end=lines.pop().slice(1)
 return {q,intro,more,end,steps:lines.map(line=>{const k=line.indexOf('|');return [line.slice(0,k),line.slice(k+1)]})}
}
lessonsByExample['computer-fundamentals']=`How does a calculator know that 7 + 5 is 12?
A computer is a machine that follows instructions. Touch the screen of a phone. The glass, the touch sensor and the tiny chips inside are physical parts called hardware. The calculator app is software, a set of instructions that tells those parts what to do.
The symbols you enter are data. They become useful information when the program works out a result that answers your question. Follow one addition from your fingertip to the display.
Tap a number|A touch sensor reports where your finger landed. The app knows the position of each button, so it can match that spot to the digit 7. Information travelling into the computer is called input.
Remember the operation|When you tap +, the app remembers both the first number and the job you selected. It uses temporary working space called memory. Now enter 5.
Calculate|Pressing equals tells the app to use the stored operation. The processor is a chip that follows small instructions. Its arithmetic circuits combine the two numbers to produce 12. Changing the plus to a multiplication sign would give 35.
Display|The app draws the digits 1 and 2 using tiny coloured dots on screen. The result travelling back to you is called output.
Save|If you ask the app to keep a calculation history, it can write the result to storage. Stored information can survive a restart. Temporary working memory usually cannot.
~Try the calculator below. After the first addition, the new first number is 12. Predict the result of adding 5 again. If you predicted 17, you tracked how the computer’s memory changed.`
lessonsByExample.wsl=`Can you use a Linux tool while your Windows applications stay open?
An operating system manages a computer’s parts and gives programs a way to use them. Windows and Linux provide different environments, so a program built for one may expect features the other does not provide.
Windows Subsystem for Linux (WSL) lets you use a Linux environment from Windows. Imagine a class exercise written for Ubuntu. You can keep a lecture open in a Windows browser while trying the exercise in a Linux shell.
Open a terminal|The terminal is a window that carries typed requests and displays replies. Open a PowerShell tab. PowerShell is the shell, the program interpreting your request.
Identify the system|The command wsl --list --verbose lists installed Linux distributions and their WSL version. A distribution bundles a Linux kernel or compatible environment with tools and default settings.
Start Linux|When you open an installed Ubuntu profile, WSL starts the environment. WSL 2 runs a Linux kernel in a lightweight virtual machine, a software-managed computer sharing your physical hardware.
Ask the shell|Type pwd in the Linux shell. It prints your current folder. The terminal shows the answer even though the command was interpreted by a Linux program.
Share files|In a typical setup /mnt/c gives Linux access to your Windows C drive. Different permission and naming rules can matter. Keep large projects close to the tools that work on them.
~WSL 1 translates Linux system calls, requests made to the operating system. WSL 2 uses a Linux kernel. Dual boot instead starts one operating system at a time and may be preferable when a lab requires direct control of the hardware.`
lessonsByExample.python=`How does a line of Python reach the screen?
A program is a set of instructions. An editor such as VS Code helps you write the instructions into a file. In print("Hello World"), print names an action. The quotation marks identify text, and the parentheses tell Python which value to give that action.
Press Run example to follow CPython, one widely used implementation of Python. The tokens, syntax trees and bytecode come from three precomputed programs. The animation illustrates the path rather than measuring execution speed.
~Try Multiply. Do the multiplication on paper first, then follow the program to the terminal. The editor helps start the job. The interpreter and operating system do the work needed to produce the result.`
lessonsByExample.gpt=`What happens when you ask why the sky is blue?
A language model is a computer program trained to recognize patterns in pieces of language. It can use the words in a question to produce an answer one piece at a time. GPT stands for Generative Pre-trained Transformer.
Follow the first seven steps to unpack that name. Then watch how a question becomes numbers and how the model chooses its next piece of text. This is a teaching model of a common design. Private product details vary.
~Try asking the same question twice. Different wording can result from the way pieces are selected. A confident sentence can be false. For factual questions, check the claim against reliable evidence.`
lessonsByExample.threads=`How can a browser open while music plays and a download continues?
Imagine reading a recipe while waiting for water to boil. You can use the wait to chop vegetables. But if you switch tasks, you need to remember which line you reached, what is in the pot and what to do next.
An application is the tool you use, such as a browser. A program is a saved set of instructions that makes it work. Follow one click while a music player and a download manager are already running. This moving cutaway is a model of decisions, not a photograph of a chip.
Click the browser|Your finger moves the pointer and taps the touchpad. The device reports a tap and position. It has no idea what a browser is.
Deliver the event|The operating system manages devices and running programs. Its input software turns the tap into a click. The desktop checks which icon was under it and asks to launch the browser.
Create a process|The operating system sets up a running instance called a process. It gives the program its own view of memory and access to resources such as open files. An existing browser may instead receive a request to open another window.
Start a thread|A thread is one ongoing path through the instructions, like a cook following a recipe. The first thread starts at the program entry point. It can ask the operating system to start another at a chosen function. One can handle clicks while the other prepares a picture.
Keep a place|Each thread has a next instruction address, temporary numbers held in tiny CPU stores called registers and a stack, a private working area for unfinished function calls and return addresses. Threads share the process code, shared data and open files. A stack belongs to one thread by convention but is in the same memory space.
Join the queue|A thread able to run is ready. The operating system keeps ready threads in waiting lists called run queues. Its scheduler chooses a candidate using rules such as priority and fairness. A blocked thread cannot compete until its event happens.
Take a turn|A core is a physical instruction engine in the central processing unit (CPU). A logical processor is an execution slot the operating system can schedule. Some cores expose two slots sharing the same machinery. The chosen thread is now running.
Execute instructions|The core fetches encoded commands such as load a number, add one and store the result. For a page counter it might load 6, add 1 and store 7. Registers hold immediate values. A cache keeps nearby copies. On a miss, the processor may need the larger working memory called RAM.
Wait for a reply|The browser asks for a page and needs a network reply. In this blocking example the requesting thread sleeps. Reading a file can also block. Other browser threads can keep the window responsive.
Switch work|The operating system saves the paused thread’s place and restores the music worker’s place. This context switch costs time. The worker supplies more audio data. The download can take a later turn. The processor need not sit idle.
Wake and resume|The network device reports incoming data. The operating system makes the waiting thread ready. When selected, it resumes with its saved state and checks the returned bytes. Ready does not guarantee immediate execution.
Prepare the page|Browser workers interpret the document and decide where the text and images fit. A drawing system prepares coloured pixels. A finished worker can exit and release its stack while other threads continue.
See the result|The display shows the new page. Taking turns so several jobs progress is concurrency. Running instructions from distinct jobs at the same instant is parallelism. Multitasking describes the system managing multiple tasks, even on one core.
~A single-threaded app can switch activities when events arrive, but a long calculation can delay every click. A multithreaded app can delegate that calculation. More workers can also spend longer competing for memory or waiting for each other. Try the timing comparison below.`
