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
