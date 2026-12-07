# Research Papers — Learning Journal

## Paper 1 — "Attention Is All You Need" (Vaswani et al., 2017)
- COMPLETE 27 Nov 2026 — all 4 concepts closed with checks passed.
- Recorded on GitHub ("Papers I've Studied") and CV with Yan's approval (directive #33).

## Paper 2 — GPT-3 ("Language Models are Few-Shot Learners", Brown et al., 2020)
- STARTED 4 Dec 2026 (main chat). Concept map: (1) next-token prediction + scale; (2) in-context learning (zero/one/few-shot); (3) decoder-only architecture, autoregressive generation; (4) results and limits.
- Concept 1 CLOSED 4 Dec 2026 — all 3 checks correct (next-token job; more knobs = more patterns; it outputs the next token itself).
- Concept 2 CLOSED 4 Dec 2026 — in-context learning: knobs frozen, the prompt changes; zero-shot vs few-shot named correctly by Yan; fine-tuning identified as the method that needs backward() + optimizer.step().
- Concept 3 CLOSED 4 Dec 2026 — decoder-only stack (96 layers at 175B); autoregressive generation explained back correctly; context window 2,048 tokens as the cap on few-shot examples.
- Concept 4 CLOSED 4 Dec 2026 — results (few-shot matching fine-tuned models; human detection of its news articles ~52%) and limits (hallucination named and connected to the RAG artefact; ability scales with model size).
- **Paper 2 COMPLETE 4 Dec 2026** — all 4 concepts closed with checks passed. Directive #33 milestone: GitHub README + CV wording proposed to Yan, approved and applied the same morning (commit c186f14; CV v3 Independent Study line added).

## Paper 3 — RAG ("Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", Lewis et al., 2020)
- STARTED 4 Dec 2026. Concept map: (1) the closed-book problem — parametric vs non-parametric memory; (2) architecture — DPR retriever + BART generator, RAG-Sequence vs RAG-Token; (3) training — marginalisation over the top-K passages, question encoder + BART trained, document encoder + index frozen; (4) results and failure modes — the artefact's failure taxonomy.
- Concept 1 CLOSED 4 Dec 2026 — parametric memory (knowledge frozen in the weights at the training cutoff) vs non-parametric memory (an external passage index, ~21M Wikipedia passages in the paper); the fix for a changed fact is updating the index, not retraining.
- Concept 2 CLOSED 4 Dec 2026 — DPR retriever (question vector ≈ query, passage vectors ≈ keys, dot-product match over the pre-built index) + BART generator (encoder–decoder); flow: question → top-K passages → generator; RAG-Token may lean on a different passage per token, RAG-Sequence holds one passage set for the whole answer.
- Concept 3 CLOSED 4 Dec 2026 — retrieval is a discrete choice, so the paper treats the passage as a latent variable and marginalises: answer probability = sum over top-K passages of (retrieval probability × answer probability given that passage); the retriever learns from answer correctness alone, with no labelled "right passage".
- Concept 4 CLOSED 4 Dec 2026 — state of the art on open-domain QA (Natural Questions, TriviaQA, WebQuestions) and FEVER vs closed-book models; knowledge updatable by swapping the index without retraining; failure modes: (1) retrieval miss / answer absent from the documents, (2) generator ignoring correct context.
- **Paper 3 COMPLETE 4 Dec 2026** — all 4 concepts closed with checks passed. Directive #33 milestone: GitHub README + CV wording approved by Yan and applied the same morning (commit 7e218c4; CV v3 Independent Study line added). Proof recorded in the Papers Learning Journal.

## Hugging Face foundations block
- STARTED 4 Dec 2026, pulled forward from the RAG build — the artefact build follows as soon as the block closes. Concept map: (1) what Hugging Face is — the Hub + the Transformers library; (2) pipelines; (3) tokenizers and embeddings; (4) loading a small generator, prompts and generation.
- Concept 1 CLOSED 4 Dec 2026 — the Hub stores pre-trained models (architecture + weights + tokenizer); the library holds the architecture code and loading machinery and assembles the model.
- Concept 2 CLOSED 4 Dec 2026 — a pipeline is one call: tokenizer → model → decoding; the task string picks the job, `model=` picks the weights; a welded pipeline cannot split a failure between retrieval and generation.
- Concept 3 CLOSED 4 Dec 2026 — tokenizers split words into subwords (tokens = words × 1.33); embeddings group similar meanings, dot-product scores rank passages; passage embeddings are computed once at build time and stored as the index.
- Concept 4 (the generator, up close) — TAUGHT 4 Dec 2026, 3 checks open: near-greedy vs sampling for a study helper; the three pieces stitched into the one prompt, in order; the 1,024-token budget (5 × 130 + 60 + 200 = 910, 114 to spare).
- Concept 4 CLOSED 6 Dec 2026 — all 3 checks answered correctly after the plain-English re-teach: greedy = always pick the top word, sampling = a lottery among the top words, greedy chosen for a study helper that must quote the notes the same way every time; prompt order rule → passages → question, question last because the model answers what comes last; token budget 500 of 512 — fits with 12 to spare. Hand-loaded with AutoTokenizer + AutoModelForCausalLM (distilgpt2); near-greedy decoding; one prompt built from instruction + top-K passages + question.
- **Hugging Face foundations block COMPLETE 6 Dec 2026** — all 4 concepts closed with checks passed. The reference PDF closes the block; the RAG artefact build follows — setup verified on the LOQ 6 Dec (torch 2.15.0+cpu, transformers 5.26.0, sentence-transformers 6.3.0; corpus in place), Build Step 1 issued, awaiting Yan's report.

## Next
- RAG artefact build — COMPLETE (v1) 7 Dec 2026: retriever verified (Hit@1 63%, Hit@5 83%), generator evaluated (0/30 fully grounded — distilgpt2 greedy repetition loops are the bottleneck, not retrieval), README draft written and awaiting Yan's review. Next: the full code understanding pass (opens at the 8 Dec 6 PM lesson), then GitHub repo + CV/LinkedIn wording with Yan's approval.
