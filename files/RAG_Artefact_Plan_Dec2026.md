# December RAG Artefact — Plan (draft, 1 Dec 2026)

**Goal in one line:** a small, honest RAG system that answers questions from Yan's own
course notes, with a measured evaluation — built in December 2026, publishable as
evidence for professor outreach in January 2027.

**What "done" looks like**
- A GitHub repo with: retriever + generator code, the notes corpus (or a clear note
  on why notes are not public), a question set with gold answers taken from the notes,
  an evaluation table, and a README that states the limits plainly.
- A measured result, not a claim: retrieval hit-rate, groundedness of answers,
  and a no-retrieval baseline for the same questions, so the RAG step is shown to
  help (or shown where it does not).
- Nothing goes on the CV / LinkedIn until Yan approves it (Directive #33) — and
  PyTorch / Hugging Face only land on the CV in Jan 2027, when this evidence exists.

## Sequence — do not skip ahead

The build waits on the learning that is already in progress. The order in the
Learning Progress Log is: PyTorch Lesson 1 (Concept 3 autograd in progress —
checks unanswered, recap at the 6 PM lesson on 1 Dec), then GPT-3 paper, then the
RAG paper. Only Phase 0 below can start before those close.

## Phases

### Phase 0 — Corpus + questions (1–3 Dec, light work)
- Pick **one subject's notes** as the corpus. Confirmed 3rd-semester subjects so
  far: DDCO, Operating Systems, OOP with Java, Data Structures. The other two
  subject names are unconfirmed — do not invent them.
- Collect the notes for that subject (his own notes / handouts he already has).
  Do **not** depend on the college Subject Sphere site — access there is still
  blocked (saved college password rejected twice).
- Write **20–30 questions** whose answers are actually in the notes, with the
  gold answer + the note page/section it comes from. Mix: definition, "why",
  and worked-example questions. These are the evaluation set — writing them
  before building is what makes the evaluation honest.
- Decision needed from Yan: which subject, and whether 20 or 30 questions.

### Phase 1 — Finish the foundations (4–11 Dec)
- Close PyTorch Lesson 1 (autograd, then the training loop), GPT-3 paper,
  RAG paper — one concept at a time, in the evening lessons, as already scheduled.
- **11 Dec, 4:00–5:00 PM IST — Amazon Student AI Bootcamp Webinar 3:**
  "Build Your Own AI Assistant: RAG with Amazon Bedrock Knowledge Bases".
  This is a direct input to the build — but only if Step 2 profile completion
  is done (CampusCrew's reminder, sent 1 Dec). If it is not done, the phase
  still works from the RAG paper alone; do not treat the webinar as required.

### Phase 2 — Minimal build (12–20 Dec)
- Retriever: chunk the notes, embed with a free Hugging Face model, retrieve
  top-k chunks per question. No paid embedding / API service (fee rule,
  Directive #36).
- Generator: a small free Hugging Face model, run locally / in a free notebook.
  If the Bootcamp gives AWS credits, Bedrock is an option to weigh then —
  not a plan dependency now.
- Keep it minimal on purpose: one retriever, one generator, one prompt template.
  No fine-tuning in December; that is a January decision if the evaluation
  shows retrieval is already solid.

### Phase 3 — Evaluate honestly (21–27 Dec)
- Metrics: retrieval hit@3 / hit@5 (is a gold chunk in the top-k?), answer
  groundedness (manual rubric: fully grounded / partly / hallucinated), and
  the same questions answered **without** retrieval as a baseline.
- Keep a failure log: the 5 worst misses, with what went wrong (chunking?
  retrieval? generation?). Those failures are the most useful part for a
  professor reading the repo.
- Target to aim for, not a promise: hit@5 above 80% on the 20–30 questions,
  with grounded answers on most. If it lands lower, the write-up says so.

### Phase 4 — Write-up + publish (28–31 Dec)
- README: what it does, how to run it, the evaluation table, the failure log,
  and the limits. Then propose the CV / GitHub / LinkedIn wording to Yan —
  nothing applied without his approval.

## Guardrails
- **College first, on survival mode:** the triage stands — DDCO and low-value
  work stay minimum-effort; this artefact is the ring-fenced real learning.
- **OpenCode '26 starts 13 Dec** (AI track, registration still Yan's step):
  keep it small — a few quality PRs, no leaderboard chase — so it does not
  displace this artefact.
- **Outreach stays paused** (Directive #34) until the artefact exists. The
  professors it will matter most to are already shortlisted: Dr Sowmya Kamath
  (NITK, ACL 2024 RAG paper) and Dr Hrishikesh Terdalkar (IIIT Hyderabad,
  RAG / GraphRAG group) — no emails until the artefact phase is ready.
- **Hands / load:** keep typing light; Muse drafts code and tables in chat,
  Yan reviews and runs. No new paid tool, no college permission needed at
  any step.

## Open decisions (Yan's)
1. Which subject's notes form the corpus? — **DECIDED 2 Dec 2026: Operating Systems notes.**
2. 20 or 30 evaluation questions?
3. Generator route: small local HF model (default) or Bedrock if Bootcamp
   credits materialise?

*Draft prepared 1 Dec 2026 by Muse. Sources: MEMORY.md (Dec artefact = RAG
evaluation over course notes; PyTorch/HF on CV only Jan 2027), Learning
Progress Log (sequence: PyTorch L1 → GPT-3 → RAG paper), Life Triage
2026-11-26 (confirmed subjects), CampusCrew / Amazon Bootcamp message
sent 1 Dec 2026 (Webinar 3, 11 Dec 4–5 PM IST).*
