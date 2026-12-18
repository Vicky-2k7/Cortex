# Beginner review · release 12

These findings come from simulated learner walkthroughs, rendered pages and implementation review. No human learner study was conducted. Critical blocks a task, high risks a wrong mental model, medium disrupts learning, and low denotes a minor inconvenience.

|Area|Severity|Evidence and impact|Correction|Implementation|Verification|
|---|---|---|---|---|---|
|RAM|High|The old opening went straight from drawer cells to a channel picker. A learner could confuse delay with throughput.|Introduce one delivery, concurrent paths, DDR edges and open-row timing first.|Added a guided example, channel animation and previous values.|Browser checked dual to single and the unchanged delay. Arithmetic tests cover defaults and boundaries.|
|RAM meters|Medium|The old scales divided by 102.4 and 40 without saying why. A large delay could look like a better score.|Remove ambiguous percentages.|Removed both meters.|Source and route check.|
|Calculator panels|High|Results replaced previous values. Comparing two trials depended on memory.|Explain each control before modification and retain the prior result with a cause.|Guides and parameter feedback for 19 models.|Automated guide and boundary checks. Selected browser changes only.|
|Threads|High|Opening text said paths of work, then offered a time slice. This left no account of what gets saved.|Follow a click to the screen. Compare execution slots, waits and saved state.|13 guided steps, timing traces and synchronization examples.|Browser checked final scene and two-core timing. Timing tests for eight combinations.|
|Terminal|High|The fixed partial command displayed a folder without parsing learner input.|Accept a restricted mkdir example and show success or duplicate error.|Simulated command field and explorer.|Browser checked Projects, Notes and repeated Notes.|
|Terminal second pass|Medium|First implementation stored one folder, so creating another could hide the first.|Keep a list until reset.|Corrected.|Browser showed both folder names together.|
|Terminal scope|Medium|Practice input accepts a short syntax only. Different commands and permission failures need a wider demonstration.|Connect examples to the broader sandbox and illustrate access failure.|Practice link and written examples. More execution cases open.|No full shell compatibility claim.|
|Cross-topic study|Medium|Learners following shell execution could encounter machine code with no guided route.|Add the missing lessons and contextual links.|15 new routes and related topics in three lessons.|Route sweep and dependency tests. Link-by-link review open.|
|Graphics, learning, algorithms and databases|High|Without concrete controlled comparisons, a learner may attribute copy time to arithmetic or assume an index always wins.|Compare waits, predictions, thresholds, search paths and page counts.|Five new calculations.|Browser checked defaults. Automated numerical examples and 4,032 search cases.|
|Catalogue|Critical|344 of 571 listings still lack a guided lesson. Learners cannot study those topics directly.|Author cases, check prerequisites, add suitable experiments and review each entry.|Open. See REGISTER.md and Depth tables.|Inventory verified, content outstanding.|
|Visual fidelity|Medium|A schematic screen does not show physical CPU internals and can be mistaken for a real device trace.|Label simulations and develop more detailed component views.|Labels added. Detailed 3D camera work remains open.|Checked narrow Threads document width. No device lab.|
|Narration|Medium|Main trace narration excludes parts of the new guides. The terminal example voice uses the default name.|Extend narration to changed examples and guides.|Open.|Speech controller tests use a test double. Audio quality unchecked.|
|Other demonstrations|High|Older interactive modules outside the calculator collection use different explanations and controls.|Review each separately, including nested terms and feedback.|Open.|A route check does not establish teaching quality.|

## Follow-up evidence

Two desktop browser passes opened all 227 guided lessons, comparing the visible heading with the selected title, checking for nonempty lesson text, horizontal document overflow and undefined or invalid numeric text. A 375-pixel Threads iframe had 360 pixels of usable width and no horizontal document overflow. This does not assess other phone layouts, device performance, full navigation, every button or comprehension. The controlled timing examples describe teaching assumptions, not machine measurements.

The numbered review tables may mention the same subject several times. A topic stays open for editorial review until its required children and prerequisite links have been checked.
