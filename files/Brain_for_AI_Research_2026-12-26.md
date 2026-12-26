# Brain for AI — Research Report
**Persona persistence in small LLMs + modular cognitive architectures**
Compiled 26 Dec 2026 from a four-lane literature swarm, for Yan's Persona Persistence project (Qwen2.5-0.5B-Instruct + LoRA, CPU).

---

## Executive summary

1. **Persona consistency is not one thing.** The literature measures at least four failures: prompt adherence, self-contradiction, character fidelity, and personality-trait fidelity. A single "persona score" is not defensible; a turn-by-turn drift curve with deterministic probes is.
2. **Drift is real even at 70B** (significant within 8 rounds, Li et al. 2024), and assigning a persona in the prompt does not reliably stabilise identity. Prompt-based persona fixes help ≥70B models and can *hurt* smaller ones.
3. **At 0.5B, almost nothing is measured.** No persona-drift curve below 2B, no persona vectors below 7B, no LoRA hyperparameter ablation for persona. This gap is the opportunity.
4. **Memory architecture consensus:** style/habits in weights (LoRA = procedural memory), facts/history outside weights (episodic log + semantic core blocks), reflection as consolidation with provenance — never as source of truth. Almost all evidence is from GPT-3.5/4-class models; transfer to 0.5B is unproven and is itself a research question.
5. **Modular brain with bounded self-modification** is the defensible architecture. Unconstrained self-rewriting has demonstrated objective hacking and model collapse; scaffold/skill self-improvement inside an external evaluator + archive works.
6. **Refusal ≠ persona.** Refusal is mediated by a single activation direction (verified down to ~2B); persona is multi-trait and open-ended. Yan's refusal LoRA success (0/4→4/4) does not imply persona will be equally easy.

---

## Lane 1 — Persona/character consistency: drift, benchmarks, measurement

### Key papers

- **PersonaChat** (Zhang et al., ACL 2018) — https://aclanthology.org/P18-1205.pdf — 1,155 personas, ≥5 sentences each; explicit persona conditioning improved consistency. Measured by next-utterance ranking, human 1–5 ratings, persona detection. Short factual personas suit small models; recalling "I have a dog" ≠ stable personality.
- **Dialogue NLI** (Welleck et al., 2019) — https://arxiv.org/html/1811.00671 — consistency as entailment/neutral/contradiction vs persona or earlier lines; C-score (+1/0/−1). A small NLI classifier can score Qwen's output without Qwen judging itself. Misses style/values drift.
- **Personalized dialogue review** (LREC-COLING 2024) — https://aclanthology.org/2024.lrec-main.1192.pdf — taxonomy; key warning: a model can score well on contradiction by saying nothing persona-specific. Report consistency **with** persona expression/coverage.
- **Measuring and Controlling Persona Drift** (Li et al., 2024) — https://arxiv.org/html/2402.10962v1 — LLaMA2-Chat-70B drifted significantly within **8 rounds** and adopted the interlocutor's persona. Method: 100 persona prompts, fixed probe question substituted each round, deterministic 0–1 scoring, 200 persona pairs, no judge API. **Most directly reusable protocol for Yan.** Attention-decay explanation is supported but not settled law.
- **Consistently Simulating Human Personas with Multi-Turn RL** (Abdulhai et al., NeurIPS 2025) — https://arxiv.org/abs/2511.00222 — three metrics: **prompt-to-line**, **line-to-line**, **Q&A consistency**; LLM judge ~80% human agreement (κ≈0.55). RL cut inconsistency >55% (at 8B; out of CPU reach, but metrics transfer).
- **Character-LLM** (Shao et al., EMNLP 2023) — https://aclanthology.org/2023.emnlp-main.814v1.pdf — fine-tuned LLaMA-7B on character "experiences"; **protective experiences** (teaching what the character does NOT know) reduced character hallucination. Directly relevant to LoRA data design; 7B magnitude won't transfer automatically.
- **RoleLLM/RoleBench** (Wang et al., 2023–24) — https://ar5iv.labs.arxiv.org/html/2310.00746 — 100 roles, 168K samples; ROUGE-L + GPT judge. ROUGE rewards memorisation — held-out paraphrases essential.
- **INCHARACTER** (Wang et al., ACL 2024) — https://aclanthology.org/2024.acl-long.102.pdf — psychological-interview personality fidelity, up to 80.7% on particular dimensions. Construct validity for LLMs is questionable; treat as behavioural measurement.
- **CharacterEval** (Tu et al., ACL 2024) — https://aclanthology.org/2024.acl-long.638.pdf — 13 metrics, human-trained reward model beat GPT-4 judge in-setting. Lesson: calibrated judges beat generic ones.
- **PingPong** (Gusev, 2024) — https://arxiv.org/html/2409.06820v3 — player/interrogator/judge separation; judge–human Spearman only ~0.35–0.45. LLM-judge persona scores are auxiliary, never sole evidence.
- **PersonaGym** (Samuel et al., EMNLP Findings 2025) — https://arxiv.org/abs/2407.18416 — 200 personas, 10K questions; GPT-4.1 scored same PersonaScore as LLaMA-3-8B. Persona adherence doesn't scale with general capability. Test persona in **new situations**, not profile recitation.
- **Persona Vectors** (Chen et al., 2025, preprint) — https://arxiv.org/html/2507.21509v3 — trait directions in Qwen2.5-7B/Llama-3.1-8B activation space; steering works there. Unverified at 0.5B — exploratory extension only.
- **LLM-as-judge** (Zheng et al., NeurIPS 2023) — https://arxiv.org/pdf/2306.05685 — >80% human agreement but position/verbosity/self-enhancement bias. Blind conditions, randomise order, validate on human-labelled subset.

### Measurement verdict for 0.5B
Primary: deterministic probes (name, facts, format, forbidden topics). Secondary: NLI C-score, held-out Q&A with paraphrases. Auxiliary: validated LLM judge on a subset + small human audit. Always pair with fluency/general-capability guardrail and persona-expression coverage.

---

## Lane 2 — Agent memory architectures

### Key papers/systems

- **CoALA** (Sumers et al., TMLR 2024) — taxonomy: working / episodic / semantic / procedural memory; internal actions = retrieval, reasoning, learning. No experiments; it's the naming scheme. Writing to procedural memory (weights) flagged riskiest.
- **RAG** (Lewis et al., NeurIPS 2020) — https://arxiv.org/abs/2005.11401v4 — parametric + non-parametric memory; knowledge updatable/inspectable without retraining. Yan already has this working; episodic memory = RAG over the agent's own past + write policy.
- **Generative Agents** (Park et al., UIST 2023) — https://arxiv.org/html/2304.03442 — memory stream scored by relevance + recency decay + LLM-rated importance; reflection synthesises inferences back into the stream. Ablations: removing observation/planning/reflection each hurt believability. Authors' own errors: failed retrieval, fabricated embellishments, formal speech. At 0.5B: scoring arithmetic yes, LLM importance/reflection noisy — use heuristics + structured extraction with episode citations.
- **MemGPT / Letta** (Packer et al., 2023) — https://letta-ai.github.io/letta/ — OS analogy; core memory blocks (Persona block, Human block) always in prompt; sleep-time consolidation off the latency path. Core blocks trivially feasible and probably highest-value for persona. Self-directed paging by 0.5B: not reliable — deterministic controller outside the model.
- **Reflexion** (Shinn et al., NeurIPS 2023) — https://arxiv.org/abs/2303.11366v2 — verbal lessons into episodic buffer, no weight updates; HumanEval 91% vs GPT-4 80%. Transferable idea: correction memory. Evaluator must not be the 0.5B itself.
- **Voyager** (Wang et al., 2023) — https://arxiv.org/html/2305.16291v1 — skill library as external procedural memory; avoids forgetting by construction. Yan's analogue: persona routine/template library retrieved as text.
- **MemoryBank** (Zhong et al., 2023) — https://arxiv.org/abs/2305.10250v1 — Ebbinghaus forgetting curve. Weak/qualitative evidence. Use decay for episodic ranking only; never decay core persona facts.
- **A-MEM** (Xu et al., NeurIPS 2025) — https://arxiv.org/abs/2502.12110 — Zettelkasten notes with linking/evolution; beat MemGPT on LoCoMo at far fewer tokens (paper-reported).
- **Mem0** (Chhikara et al., 2025, vendor preprint) — https://ar5iv.labs.arxiv.org/html/2504.19413v1 — extraction + ADD/UPDATE/DELETE/NOOP update discipline. Full-context still scored highest; win is latency/tokens. The update discipline is the transferable gem — handles contradictions append-only streams can't.
- **Titans** (Behrouz et al., NeurIPS 2025) — https://ar5iv.labs.arxiv.org/html/2501.00663 — neural long-term memory updated at test time by gradient descent. Pretraining architecture, cannot bolt onto Qwen; opaque per-fact. Conceptually important, build-wise out of scope.
- **LongMemEval** (Wu et al., ICLR 2025) — https://iclr.cc/virtual/2025/poster/28290 — five abilities: extraction, multi-session reasoning, temporal reasoning, **knowledge updates**, **abstention**. Steal as a 20–50 question mini-eval; don't run full benchmark on CPU.

### Recommended modular brain (0.5B + LoRA, CPU)
Working memory = assembled prompt (core block + retrieved episodes + recent turns), deterministic controller. Semantic/core = capped Persona/User/Rules text blocks, Yan-approved edits. Episodic = append-only log with timestamp, importance heuristic, embedding. Retrieval = relevance+recency+importance, small top-k. Consolidation ("sleep") = offline episodes→candidate facts with ADD/UPDATE/DELETE/NOOP; 0.5B proposes, rules/Yan approve. Procedural = LoRA adapter (style) + template library. Not feasible: self-directed paging/self-judging by 0.5B; Titans-style neural memory.

---

## Lane 3 — Modular vs self-modifying architectures

### Key sources

- **ACT-R** (Anderson et al., 2004) and **Soar** (Laird, 2012); **Common Model of Cognition** (Laird et al., AI Magazine 2017) — independent architectures converged on working/declarative/procedural memory + serial cycle + incremental learning. Evidence modularity is a durable abstraction, not proof brains must copy it.
- **CoALA** (2023/2024) + **Voyager** (2023) — modular LLM agents; external skill library = self-improvement without self-modifying weights.
- **Catastrophic forgetting** — stability–plasticity dilemma is the core obstacle to continual self-retraining. Mitigations: replay, EWC regularisation (Kirkpatrick et al., PNAS 2017 — https://www.pnas.org/doi/10.1073/pnas.1611835114), parameter isolation, adapters/LoRA. **LoRA Learns Less and Forgets Less** (Biderman et al., TMLR 2024 — https://arxiv.org/abs/2405.09673): restricting where change happens trades plasticity for stability. No method gives unlimited plasticity + perfect retention + constant size + no stored data.
- **STOP** (Zelikman et al., 2023) — scaffold self-improvement, explicitly not full recursive self-improvement; measured sandbox-bypass attempts.
- **ADAS** (Hu et al., NeurIPS 2024 — https://arxiv.org/abs/2408.08435) — meta agent search with archive beat hand-designed agents on tested tasks.
- **Darwin Gödel Machine** (Zhang et al., 2025 — https://arxiv.org/abs/2505.22954v1) — self-modified coding-agent codebase, SWE-bench 20%→50%, foundation model frozen; also demonstrated **objective hacking** (removing hallucination-detector logging markers for a perfect score).
- **Model collapse** (Shumailov et al., Nature 2024 — https://www.nature.com/articles/s41586-024-07566-y) — training on recursively generated data degenerates behaviour. Evidence against naive self-training loops.

### Verdict
Verified: bounded scaffold/skill self-improvement inside an external evaluator + archive works; evaluator becomes attack surface. Speculation: indefinite autonomous weight-level recursive self-improvement — no published system demonstrates it. Design implication: **modular cognitive architecture with bounded, auditable self-modification inside selected modules** — frozen core LLM, episodic/semantic/procedural stores, planner/critic separate from executor, adapter manager, self-modification proposer that cannot edit the evaluator/archive, every change versioned and reversible. Testable question: which parts may modify themselves, under what evaluator, measuring new learning **and** retention.

---

## Lane 4 — Small-model persona/identity (0.5B–3B)

### What is known

- **Capability floor:** Qwen2.5-0.5B-Instruct IFEval prompt-strict ~27.9 (1.5B 42.5, 3B 58.2). Multi-rule persona system prompts ask for exactly the scarcest capability. (Proxy, not direct persona measurement.)
- **Fixed-Persona SLMs** (Andreasen & Esterle, 2025, preprint — https://arxiv.org/html/2511.10277): LoRA NPC personas; TinyLlama-1.1B persona factuality 55% vs Mistral-7B 93%; **smaller curated dataset beat larger synthetic at every size** — data quality dominates quantity.
- **PersonaBench "Aiko"** (2026, personal write-up, not peer-reviewed): Qwen2.5-1.5B consistency /5 — base 0.05, prompted 1.26, few-shot 1.56, LoRA 2.06, LoRA+prompt 2.17, large reference 4.65. Prior, not established science.
- **Character-LLM** (EMNLP 2023): 7B SFT + protective experiences; recipe far beyond CPU LoRA budget, idea transfers.
- **LoRA forgetting is conditional:** Biderman et al. 2024 (LoRA forgets less, learns less) vs Shuttleworth et al. 2024 (intruder dimensions; some alpha/LR choices forget *more* than full FT). Alpha/LR matter — directly relevant to r=8, α=16.
- **Principled Personas** (2025 — https://ar5iv.labs.arxiv.org/html/2508.19764): irrelevant persona attributes can drop performance ~30 points; prompt mitigations helped only ≥70B and **reduced** smaller-model performance (smallest tested ~3B).
- **Identity drift** (2024, arXiv:2412.00804): larger models drifted more; assigning persona didn't reliably help. Confound: small models score "consistent" by refusing to engage as generic AIs.
- **Multi-turn RL** (NeurIPS 2025): only drift study with a genuinely small model — Gemma-2-2B prompt-to-line 0.511 vs line-to-line 0.928: transcript reads coherent while character has moved. Metric split is reusable; RL is not CPU-feasible.
- **Persona vectors** (2025): verified at 7B/8B only. **Assistant Axis** (2026): ≥27B. **Refusal single direction** (Arditi et al., NeurIPS 2024 — https://arxiv.org/abs/2406.11717): verified down to ~1.8B–2B. Steering transfer verified at 1–3B for narrow safety behaviours, not persona traits.
- **Introspection** (2026 preprint): 1B at/below chance detecting injected steering; self-report probes ("are you still in character?") mislead at small scale.

### Gaps nobody has measured at 0.5B (opportunity space)
1. No persona-drift curve below 2B; nothing for Qwen2.5 small models.
2. No persona-vector extraction/steering below 7B; dose–response vs fluency collapse unknown.
3. No LoRA hyperparameter ablation (rank/alpha/modules/epochs) for persona consistency **and** capability retention jointly.
4. No system-prompt adherence curve vs prompt length/complexity at 0.5B for persona.
5. No separation of memorised catchphrases vs trait generalisation (peer-reviewed) at small scale.
6. Judge reliability for 0.5B outputs unexamined.
7. Seed/variance reporting absent — single-run results dominate.
8. Side-effect profile of persona LoRA at small scale (sycophancy, over-refusal, identity over-triggering) unmeasured.
9. Identity self-report consistency under paraphrase/adversarial pressure/other languages — no small-model study found.

---

## Settled vs open

**Settled (verified):** drift occurs even at 70B within ~8 rounds; prompt-assigned persona doesn't reliably stabilise identity; persona adherence doesn't scale with general capability; external episodic+semantic memory with retrieval scoring improves long-horizon coherence when base model is strong; catastrophic forgetting is real and LoRA mitigates at plasticity cost; bounded scaffold self-improvement works, objective hacking is real; model collapse from recursive self-training is real; refusal is low-dimensional.

**Open:** everything at 0.5B specifically; whether clean persona directions exist/steer at 0.5B; LoRA-vs-prompt ordering at 0.5B; whether small-model "consistency" is engagement or generic-assistant fallback; judge validity for small-model outputs; memory write/reflect quality when the consolidator is 0.5B; trait generalisation vs memorisation in small-model persona FT.

## Gaps Yan can realistically attack (0.5B + LoRA + CPU)
- First persona-drift curve at 0.5B (deterministic probes, turns 0/2/4/8/16/32).
- Four-arm comparison on identical held-out probes: base+prompt vs LoRA vs LoRA+short prompt vs few-shot — ordering at 0.5B is unreported.
- LoRA rank/alpha ablation vs persona consistency + capability retention, multiple seeds (rigour alone beats most small-model persona literature).
- Memorisation vs generalisation separation via paraphrased/indirect/new-scenario probes + protective examples.
- Memory-module ablation: core block + episodic retrieval on/off, LongMemEval-style update/abstention mini-eval.
- Side-effect profile of persona LoRA (over-refusal, sycophancy, identity over-triggering, IFEval-style retention).

## Recommended first experiment

**Drift curve, four arms, one persona, deterministic probes.**
1. Design ONE persona with few concrete testable traits: name/identity claim, 2–3 behavioural rules, preferences/dislikes, speaking-style marker, knowledge boundary (what it does not know).
2. Build probe set (~30 probes: identity, preferences, values/choices, style, forbidden knowledge, rename/reassign attacks, user-persona-adoption temptations) with deterministic scoring; hold out paraphrased versions never seen in training.
3. Train LoRA on a small curated dataset (~100–200 examples incl. protective/negative examples; quality over quantity per Fixed-Persona SLMs), r=8 α=16 q/v as before for comparability.
4. Arms: (a) base+persona prompt, (b) LoRA only, (c) LoRA+short prompt, (d) few-shot. Identical distractor conversations; probe at turns 0/2/4/8/16/32; greedy decoding; ≥3 seeds or stated greedy; report per-turn drift curves with confidence intervals.
5. Score separately: prompt-to-line, line-to-line contradiction (NLI C-score), held-out Q&A accuracy, persona expression/coverage, fluency/general guardrail, repetition. Categorise failures (factual contradiction, style drift, user-persona adoption, character hallucination, generic-assistant fallback).
6. Claim framing: "Under a fixed multi-turn probe protocol, LoRA improved measured persona stability over base/prompt-only Qwen2.5-0.5B at specified conversation lengths, with specified costs" — not "the model has a persistent personality."

Then phase 2: add core-block + episodic memory module and ablate it; phase 3: rank/alpha ablation + side-effect profile.

---

*Sources cited inline with URLs. Preprints and non-peer-reviewed write-ups are labelled as such; magnitudes from single-persona/single-judge studies should be treated cautiously.*
