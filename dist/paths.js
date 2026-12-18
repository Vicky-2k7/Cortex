// One entry per causal transition. Target names reference the scene graph.
export const paths={}
function path(id,lines){paths[id]=lines.trim().split('\n').map(x=>{let [target,name,note,detail]=x.split('|');return{target,name,note,detail}})}
path('laptop',`
Power|Power request|Pressing the button sends a signal to the embedded controller. The battery or adapter already supplies standby power.|On this example x86 laptop the embedded controller (EC) listens on an always-on supply even while the main CPU is off.
Power manager|Sequence the rails|The controller asks power circuits to switch on groups of supply lines called rails.|Regulators supply the required voltages. Power-good signals and stable clocks let reset be released in the appropriate order.
CPU|First instruction|Once released from reset, the processor starts running firmware stored on the board.|A reset vector leads into early platform firmware. UEFI is the modern firmware interface, while BIOS describes an older approach.
RAM|Prepare memory|Firmware prepares working memory and checks that essential hardware can start. These checks are often called POST.|Memory training adjusts timing. Power-on self-test coverage varies. Fast boot can skip some checks.
SSD|Find the loader|Firmware looks up a boot entry and starts the chosen loader from storage.|Here the UEFI boot manager follows a boot entry to an EFI program on the system partition. Secure Boot may check signatures.
RAM|Load the kernel|The loader reads the heart of the operating system, called the kernel, into RAM.|A loader may also prepare early drivers and an initial file system. The storage controller can transfer data directly into memory.
CPU|Hand over control|The processor now runs the kernel. It sets up memory, schedules tasks and starts device drivers.|The kernel takes control of resources and starts the first user-space processes. Driver initialization can overlap other work.
GPU|Start the interface|System services start and graphics software prepares the sign-in screen.|A display driver and graphics stack present frames. Basic firmware graphics may already have shown an earlier logo.
Display|Ready to sign in|The display shows the sign-in screen. Input devices and software are ready to respond.|This is a cold boot example. ARM systems may begin in on-chip ROM. Boot managers, checks and services vary by device and operating system. Waking from sleep skips much of this path.`)
const mechanisms={
cpu:'Registers/Fetch/Use the instruction address to request the next instruction.|Cache/Read/Look for the instruction close to the core. A miss needs another memory access.|CPU cores/Decode/The core identifies the operation and its inputs.|ALU/Execute/For an addition, the arithmetic unit combines two values.|Registers/Write back/Save the result for a later instruction.',
motherboard:'SSD/Request/A program needs a file. The processor asks the storage controller for its data.|RAM/Transfer/The controller moves data over board connections into working memory.|CPU/Consume/The CPU reads the bytes through the memory system.|GPU/Present/Graphics hardware can use the prepared data to draw a frame.',
gpu:'Graphics memory/Input/Place image data in graphics memory.|GPU compute units/Parallel work/Many lanes calculate different pixels or values in parallel.|Graphics memory/Output/Store results in a buffer so the display system can read the image.',
keyboard:'Keycaps/Press/A finger pushes the key down.|Key switches/Contact/The switch changes an electrical connection.|Scan matrix/Detect/The controller scans rows and columns, filters bounce and sends the key event to the operating system.',
ram:'Memory chip/Select/The memory controller chooses a bank and row.|Data bits/Write/Write circuits set the electrical state of cells to represent bits.|Memory chip/Read/Sense amplifiers detect small differences and restore the row.|Data bits/Return/The requested burst travels back to the processor. DRAM also needs periodic refresh.',
ssd:'Data bits/Request/The operating system requests a block by its logical address.|Memory chip/Locate/The drive controller maps the address to flash pages.|Memory chip/Sense/The chip reads threshold voltages representing stored values.|Data bits/Deliver/The controller checks for errors and returns the data. Writes use fresh pages and erases operate on larger blocks.',
battery:'Battery cell 1/Discharge/Chemical reactions create a potential difference across the cell.|Battery cell 2/Combine/Cells are connected to deliver the required voltage and capacity.|Power connection/Supply/Protection and power circuits deliver energy to the computer through a closed circuit.',
cooling:'Processor/Generate/Active circuits release heat.|Heat sink/Conduct/Heat passes through the thermal interface and into metal fins.|Fan/Move air/A fan carries warm air away. Temperature sensors guide its speed.',
'cpu-cores':'Shared cache/Fetch/Cores request instructions and data from the memory system.|Core 1/Run/One core decodes and runs a task.|Core 2/Parallel task/Another core can run an independent task at the same time.|Registers/Save/Registers hold each running task’s immediate values.',
alu:'Input A/Operand A/A register supplies the first number.|Input B/Operand B/Another register supplies the second number.|ALU logic/Add/Logic gates combine each pair of bits and propagate carries.|Result/Output/The result and relevant flags are available for the next operation.',
registers:'Register 1/Read/Read a value from a small location inside the core.|Register 2/Combine/An instruction can use another register as a second operand.|Register 3/Write/Save the computed result in a destination register.',
cache:'Cache level 1/Check L1/Look in the nearest cache for the requested memory line.|Cache level 2/Check L2/After a miss, try a larger cache.|Cache level 3/Check L3/This example has another level. A further miss may require RAM.|Cache level 1/Refill/A fetched copy can make the next request faster.',
transistor:'Gate/Apply voltage/A voltage at the insulated gate creates an electric field.|Channel/Form a channel/In this n-channel example the field attracts enough electrons to create a conducting path.|Source/Connect/With a voltage difference, charge carriers can move through the channel.|Drain/Conduct/The device conducts between source and drain. Lowering gate voltage suppresses conduction.',
'logic-gates':'Input A/Read A/Select the state of the first input.|Input B/Read B/Select the second input.|AND gate/Combine/Transistor circuits implement a rule that needs both inputs high.|Output/Observe/Only two high inputs produce a high output. Try changing either switch.',
binary:'Bit 3/Eights/Set the left switch to add eight.|Bit 2/Fours/The next bit contributes four when it is on.|Bit 1/Twos/This position contributes two.|Bit 0/Ones/Add the selected weights to read the number.'
}
for(let [id,rows] of Object.entries(mechanisms))paths[id]=rows.split('|').map(r=>{let[target,name,note]=r.split('/');return{target,name,note}})
export const routes={'neural-network':[0,2,5,7],embeddings:[1,2,4,7],'vector-database':[1,7,2,3],git:[0,2,3,4],docker:[0,4,0,2]}

// Walk one register-to-register addition through a simplified sequential core.
const addTrace=[
['The next instruction address','The address goes to the instruction memory system','Without the address the processor cannot locate the intended operation.'],
['An instruction address','The bytes describing ADD arrive from the cache or a slower memory level','A cache miss can be handled by waiting for another level. No readable instruction means execution cannot proceed.'],
['The bytes for ADD','The decoder identifies addition and the two source registers','The processor needs this interpretation to select arithmetic instead of another operation.'],
['Values 2 and 3 read from two registers','The adder produces 5 in this example','Without arithmetic the destination would have no valid sum.'],
['The result 5','A destination register receives 5 for a later instruction','Without a saved or forwarded result, an instruction relying on it could read an older value.']
]
paths.cpu.forEach((step,i)=>{const [a,b,c]=addTrace[i];step.detail='Input — '+a+'. Output — '+b+'. '+c+' Real processors may overlap several instructions.'})
