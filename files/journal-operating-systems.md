# Operating Systems — Learning Journal

## Module 1 (notes received 3 Dec 2026)
- Corpus: 61 pages, ~11,300 words → 20 chunks (M1-C001–M1-C020) along section boundaries.
- Coverage: Ch. 1 Introduction, Ch. 2 OS Structures, Ch. 3 Processes, Ch. 4 Threads, Ch. 6 CPU Scheduling.
- Evaluation set: 30 questions with gold answers + source sections (RAG artefact Phase 0) — **approved by Yan on 4 Dec 2026**. Phase 0 is closed; the build is complete (v1, 7 Dec 2026) — see below.

## RAG artefact — build (7 Dec 2026)
- Build complete (v1), ahead of the plan's 12 Dec start: embed_passages.py (20 passages → embeddings of shape (20, 384)), retrieve.py (dot-product top-5 retrieval), evaluate.py (full 30-question retrieval evaluation), answer.py (distilgpt2 generator over the top-2 passages) and gen_eval.py (30-question generation evaluation, RAG vs no-retrieval baseline).
- Retrieval evaluation: Hit@1 19/30 (63%), Hit@5 25/30 (83%) — above the 80% target. Five misses (Q5, Q10, Q21, Q24, Q27): definition/comparison questions whose vocabulary is spread across neighbouring chunks.
- Generation evaluation: RAG fully grounded 0/30, partly grounded 3/30, failed 27/30; no-retrieval baseline 0/30. The bottleneck is the generator, not the retriever — greedy decoding in distilgpt2 falls into repetition loops even when the gold passage was retrieved correctly.
- Write-up: README draft written 7 Dec 2026, awaiting Yan's review; nothing published. Next: a full understanding pass over all five scripts (opens at the 8 Dec 6 PM lesson), then GitHub repo + CV/LinkedIn wording with Yan's approval. The generator improvement (repetition guard / stronger model) is a named January step.
