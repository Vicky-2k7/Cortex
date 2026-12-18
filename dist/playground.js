export const trials=[
 [
  "Running a local AI model",
  "inference",
  "Prompt → tokenizer → weights → answer",
  "Budget 5 GB for 7 billion parameters. At one byte each the weights alone need 7 GB. Try half a byte. What remains for working memory?"
 ],
 [
  "Comparing local and cloud AI",
  "llm",
  "Device → local model or remote server",
  "Compare 2 s locally with 1 s remote compute plus a 1.5 s round trip. Cut network time to 0.1 s. Which wins? Offline the remote path fails."
 ],
 [
  "Exploring an AI API",
  "api",
  "Client → request → model → response",
  "Give a mock endpoint a 100-token total limit. Send 80 and reserve 30. Reduce the reply to 20 to fit."
 ],
 [
  "Building a conceptual chatbot",
  "assistant",
  "Conversation → context → reply",
  "Keep only the last two messages. Introduce a name, greet twice and ask for the name. Restore the first message to recover the clue."
 ],
 [
  "Exploring a RAG document assistant",
  "rag",
  "Question → search → excerpt → answer",
  "Index two cards, “hours 9–5” and “room 4”. Ask when the office opens. Hide the first card and require an explicit unknown."
 ],
 [
  "Understanding a tool-using AI agent",
  "ai-agents",
  "Intent → tool choice → result",
  "Give a paper agent a calculator and a calendar. Ask for 12 × 7, then a booking. Deny write permission. A proposed booking is still unconfirmed."
 ],
 [
  "Comparing AI coding agents",
  "unit-testing",
  "Task → patch → tests",
  "Compare two proposed fixes for an empty list, return 0 or raise an error. Change the specification from sum to maximum. Which hides missing input?"
 ],
 [
  "Python automation",
  "python",
  "Files → rules → rename plan",
  "List A.txt and a.txt. Lowercase both on paper. Detect the collision before any write and retry with unique prefixes."
 ],
 [
  "Command-line applications",
  "cli",
  "Arguments → parser → output",
  "Trace a mock repeat command with count 3 and word hi. Try count cat. Reject before looping."
 ],
 [
  "Browser extensions",
  "website",
  "Page → permitted extension → badge",
  "Count three visible headings. Allow a mock extension access only on this page. Switch domains and explain why the badge should disappear."
 ],
 [
  "Browser automation",
  "gui",
  "Action → page update → assertion",
  "Draw a button that appears after 2 seconds. Test a click after 1 second versus waiting for visibility with a 3 second deadline."
 ],
 [
  "Web scraping",
  "frontend",
  "HTML → selector → records",
  "Write two price tags on paper with class cost. Rename one to price. A cost-only selector silently loses a row. Check count before averaging."
 ],
 [
  "Data analysis",
  "data-science",
  "Rows → clean → mean",
  "Average 2, 4 and a missing reading. Compare dropping the missing row with inserting zero. Which assumption changes 3 to 2?"
 ],
 [
  "Interactive dashboards",
  "web-application",
  "Rows → filter → chart",
  "Plot two sales of 4 and 8. Filter out sales below 5. Recompute both total and count to catch a stale label."
 ],
 [
  "SQL databases",
  "sqlite",
  "Table → predicate → results",
  "Trace SELECT COUNT(*) FROM scores WHERE n > 5 on 4,5,6. Change > to >= and identify the newly included row."
 ],
 [
  "Semantic search",
  "embeddings",
  "Text → vector → similarity",
  "Use query (1,0) and documents (1,0) and (0,1). Multiply matching entries and sum. Swap the query coordinates. Equal scores need a tie rule."
 ],
 [
  "Search engines",
  "database",
  "Words → index → intersection",
  "Map red to pages 1,2 and car to 2,3. Compare AND with OR. Delete page 2 without updating the index and find the stale result."
 ],
 [
  "Docker containers",
  "docker",
  "Image → container → storage",
  "Draw a file inside a temporary container. Replace the container. Repeat with a separate volume and track which file survives."
 ],
 [
  "Multi-container applications",
  "docker-compose",
  "Web service → service name → database",
  "Label two boxes web and db. Point web at itself then db. A healthy database cannot fix the wrong address."
 ],
 [
  "Self-hosting",
  "deployment",
  "Client → reverse proxy → service",
  "Route /notes to port 8000 on paper. Move the service to 9000. Update the route to recover from the failed connection."
 ],
 [
  "Linux system exploration",
  "linux",
  "Shell → working directory → path",
  "In the practice terminal inspect pwd, list entries with ls and try cd into a missing directory. Check pwd again to see whether failure moved you."
 ],
 [
  "Virtual machines",
  "virtual-machines",
  "Host → hypervisor → guests",
  "Reserve 4 of 16 GiB for the host. Fit two 6 GiB guests then try adding a third without overcommit. Account for overhead."
 ],
 [
  "Client-server communication",
  "tcp",
  "Client → connection → server",
  "Draw request and response arrows. Lose the acknowledgement and repeat the request after reconnecting. Use a unique request ID to spot duplicates."
 ],
 [
  "Network packet journeys",
  "networks",
  "Device → router → router → server",
  "Start a packet with a hop limit of 2. Subtract one at each router and discard at zero. Retry with 3."
 ],
 [
  "Encryption and software trust",
  "encryption",
  "Publisher → signed digest → verifier",
  "Match a pretend signed fingerprint A with download B. Reject the mismatch. Repeat with A and ask how you established trust in the signing key."
 ],
 [
  "Computer vision",
  "computer-vision",
  "Pixels → threshold → mask",
  "Classify brightness 20,110,180 above 100 as foreground. Raise the threshold to 150. Which detail disappears?"
 ],
 [
  "Gesture recognition",
  "sensors",
  "Frames → hand position → gesture",
  "Trace x positions 2,4,9. Trigger a swipe above displacement 5. Reverse the order and distinguish direction from distance."
 ],
 [
  "Speech recognition",
  "speech-recognition",
  "Sound → candidate words → transcript",
  "Compare “write” and “right” after “turn”. Change the preceding word to “please”. When should the system request confirmation?"
 ],
 [
  "Text-to-speech",
  "text-to-speech",
  "Text → pronunciation → waveform",
  "Read “I read daily” and “I read yesterday” aloud. Remove the time cue. Explain why identical spelling can produce the wrong sound."
 ],
 [
  "Machine learning training",
  "training",
  "Prediction → error → update",
  "Start at 2 with target 6. Add half the remaining error twice. Compare with doubling the error correction, which oscillates."
 ],
 [
  "Cloud deployment",
  "cloud-computing",
  "Traffic → replicas → service",
  "Send 90 requests per second to two copies handling 40 each. Add a third. What happens when one fails?"
 ],
 [
  "WebSockets",
  "api",
  "Client ↔ persistent socket ↔ server",
  "Send messages numbered 1,2,3. Disconnect after 1 and receive 3 on reconnect. Design a replay request for the missing message."
 ],
 [
  "IoT",
  "iot",
  "Sensor → gateway → alert",
  "Report 19,21,19 degrees against a 20 degree threshold. Require two high readings in a row. Compare false alerts and delay."
 ],
 [
  "Hardware and GPU performance",
  "gpu",
  "System memory → GPU → output",
  "Copy 8 GB across a 16 GB/s link before 0.1 s of compute. Halve compute time. Why does the total fall by only 0.05 s?"
 ],
 [
  "Blockchain fundamentals",
  "blockchain",
  "Record → digest → next record",
  "Label three linked blocks with their previous fingerprints. Change the middle data. Find the broken link and explain why a trusted checkpoint matters."
 ],
 [
  "Software testing and debugging",
  "unit-testing",
  "Input → function → expected value",
  "Test a pass mark of 50 against 49,50,51. Compare > with >=. Which single test reveals the error?"
 ],
 [
  "Performance profiling",
  "monitoring",
  "Trace → timings → bottleneck",
  "Split 100 ms into 80 for storage and 20 for rendering. Halve each separately. Which saves more and what becomes the next bottleneck?"
 ],
 [
  "Open-source repository exploration",
  "open-source",
  "README → entry point → tests",
  "Trace a lesson ID from data.js to studio.js in Cortex. Remove its mapping on paper. Identify which navigation check should fail."
 ]
]
