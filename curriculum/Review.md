# Recursive curriculum review

Read Depth-1.tsv through Depth-6.tsv in order or filter by hierarchy. These are review records, so the same concept can appear under multiple parents. The first section tracks numbered requirements and topic lists. The catalogue follows, then lesson stages, linked components, reading sections, calculators and Playground exercises. The source inventory lives in scope.json. Run the verification suite to regenerate the tables from the current lessons. Add newly discovered concepts to the relevant branch of scope.json.

**D** requires an explanation from first principles. Define terms and assumptions, trace a working example, explain each transition and unit, contrast a failure and an alternative, and test whether the learner can transfer the idea to a different case. For interface requirements, check the corresponding workflow with real controls and record exceptions. Visual and experiment columns identify relevant lesson resources or outstanding design tasks. They do not certify relevance to every child.

Candidate means a literal text match. Unmapped means the search needs editorial resolution. Neither is a quality score. A parent's review stays open until every required child has evidence, including prerequisite and interaction checks. No branch is signed off. Shared component paths stop at revisited nodes to avoid cycles.

## Second pass

- All 212 routes opened with matching headings, visible content and no horizontal document overflow at the tested desktop size. A route check leaves collapsed sections, audio, device compatibility and learner comprehension open.
- 359 catalogue rows lack a guided route. Resolve duplicate listings against canonical topics before authoring. Review short explanations and unexplained abbreviations using REGISTER.md and the stage rows together.
- Cache coherence needs a controllable two-core trace. Attention needs a full multi-head matrix walkthrough. Test both with unfamiliar inputs.
- The 38 guided tasks include paper traces. Local runtimes, physical devices, cloud services and external software setup still need practical validation. Keep simulated results separate from measurements.
- The hardware hierarchy uses component descriptions and selected scene focus. Verify each component's visual detail before calling it a complete interactive model.
- Review terms embedded in prose and compound requirements manually. The inventory covers enumerated items and known lesson structures. Additional implied prerequisites remain to be identified.
