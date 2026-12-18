# Cortex

**Transform curiosity into mastery.**

Cortex helps a beginner trace a familiar action through a computer. A learner can follow a Python statement into bytecode, inspect the path from a motherboard to a cache, or predict how a model changes after training. Each activity connects an observable result to an engineering decision.

## Learning experience

- **Foundation** introduces terms and prerequisites within the lesson.
- **Technical** follows the steps and the information passed between them.
- **Engineering** adds limitations, choices and checks for understanding.

The catalogue covers computing, programming, the web, data, AI, cloud infrastructure, cybersecurity, professional engineering and emerging technology. There are 210 guided lessons among 571 catalogue entries. The other 361 entries identify gaps.

## Interactive tools

The lesson studio combines step diagrams, expandable branches, comparisons, transcripts and device speech. Spatial models support hardware exploration. Process lessons can use a linear trace with an optional spatial view. Seven examples have custom traces. Other lessons reuse their authored steps. Twenty decision scenarios include an operating system comparison across twenty dimensions.

The notebook exercise trains a single neuron on three receipts. A separate quantity checks generalization. The terminal uses a limited in-memory interpreter. Optional AI tutoring depends on a compatible model. Device voices and microphone support vary. Progress stays in the current browser.

## Architecture

```mermaid
flowchart TD
    A[Authored lesson data] --> B[Node curriculum export]
    B --> C[Python validation and indexing]
    D[CPython sample programs] --> C
    C --> E[Generated static module]
    E --> F[JavaScript lesson studio]
    A --> F
    F --> G[Canvas and HTML diagrams]
    F --> H[Speech and transcript]
    F --> I[Browser storage]
```

| Area | Responsibility |
|---|---|
| dist | HTML, CSS and JavaScript modules for the catalogue, lessons, models, tools and progress |
| curriculum | Python standard-library checks, prerequisite analysis, recommendation index and CPython traces |
| tests | Node assertions covering curriculum structure, geometry, calculations, terminal behaviour and reader controls |
| gateway.mjs | Optional local model adapter, separate from the static application |

The build uses CPython 3.12 and Node 24. The browser loads generated examples and never executes learner-supplied Python. No additional service is required for the core lessons.

## Quality and roadmap

The curriculum audit lists visual priorities and missing topics. Structural checks cover prerequisite order, links, six lesson levels and example data. A simulated speech engine exercises controls independently of actual device playback. Testing on more devices, learner studies, deeper component relationships and additional worked examples remain priorities. Historical release documents describe their respective snapshots.

## Licensing

No project license is declared. Third-party documentation and tools retain their own terms.
