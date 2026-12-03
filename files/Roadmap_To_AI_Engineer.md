# Yan's Roadmap — B.Tech Student → AI Engineer (Generative AI / LLMs)

*Compiled 2 Dec 2026 from Yan's own decisions and directives. The destination and the route are his; Muse maintains this map and flags when reality diverges from it.*

## The goal (in Yan's terms)
Become an **AI engineer in generative AI and LLMs**, ending at a **top product company (FAANG / MAANG class)**. Stepping stone: **research internships at IIT/NIT-tier institutes first** — they build the profile, the skills and the recommendations that the product-company applications later stand on.

Starting position (Dec 2026): 2nd year / Sem 3, B.Tech CSE, Cambridge Institute of Technology, Bengaluru. CGPA 8.53/10 (Sem 1: 8.05 → Sem 2: 9.00). Expected graduation 2029. College is a tier-3 safety net — the degree gets finished, on survival mode, but the real education runs on this route.

## The main route (the spine)
**Papers → skills → proof artefact → professor outreach → research internship → product-company applications.**

### Phase 1 — Foundations by paper and by hand (Nov–Dec 2026) — IN PROGRESS
- Paper track (evening lessons, 3 evenings/week rhythm):
  - ✅ *Attention Is All You Need* — COMPLETE 27 Nov 2026 (all 4 concepts, checks passed; on GitHub README + CV)
  - Next: *GPT-3 — Language Models are Few-Shot Learners*
  - Then: *RAG — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*
- Skill track (taught in chat, directive #35 method):
  - PyTorch Lesson 1: ✅ tensors & shape, ✅ elementwise vs matmul, ✅ autograd — next: the training loop, then nn.Module
  - Then: Hugging Face Transformers (pipelines, tokenizers, fine-tuning a small model)
  - Supporting stack alongside: NumPy/Pandas/Matplotlib, Jupyter, LaTeX basics
- **Data stack (the "etc.") — slotted, not separate:** NumPy (the maths under tensors — arrays, vectorised ops) is woven into the PyTorch lessons; **Pandas** (loading, cleaning and tabulating data — needed the moment the RAG evaluation produces results tables, Dec 2026) and **Matplotlib** (plotting those results for the write-up) are taught just-in-time during the artefact's evaluation phase; Jupyter is the notebook environment the artefact is built in; LaTeX basics arrive when the first paper-style write-up or professor-facing document needs them.
- **Maths — just-in-time, tied to concepts, never a separate theory semester:**
  - *Linear algebra* (vectors, matrices, dot products): already being learned through tensors and attention — formalised as the lessons need it.
  - *Calculus* (derivatives, chain rule): already intuitive via autograd; only the used parts get formal names.
  - *Probability & statistics* (distributions, mean/variance, Bayes, evaluation thinking): from the Krish Naik course's statistics sections, selectively, in Dec 2026–Jan 2027 — it is also what makes evaluation metrics (hit@k, groundedness) meaningful rather than decorative.
  - College maths subjects run in parallel on survival mode; where a college topic overlaps this list, it gets real effort, otherwise minimum viable.
- Krish Naik Udemy bootcamp: used selectively for statistics + classical ML foundations only (~25–30h of it); it does not cover the GenAI route and never displaces the paper/PyTorch track.

### Phase 2 — The proof artefact (December 2026) — STARTED
- **RAG evaluation over Operating Systems course notes** (corpus decided 2 Dec 2026): chunked notes → retriever + small free HF generator → evaluated on 30 pre-written questions (hit@3/hit@5, groundedness, no-retrieval baseline, 5-worst-misses failure log) → GitHub repo + write-up by 31 Dec.
- Why it matters: the shortlisted RAG professors (IIIT-H LTRC's RAG/GraphRAG group; NITK's ACL 2024 RAG paper) make this artefact the attachment that turns a cold email into a credible one.
- OpenCode '26 (GeekHaven IIIT-A, 13 Dec–17 Jan): runs alongside, scoped SMALL — AI track, a few quality PRs, mentorship value; not a leaderboard chase, never displacing the artefact.

### Phase 3 — Platforms catch up (January 2027)
- With the artefact as evidence (directive #33, Yan's approval first): PyTorch + Hugging Face go on the CV skills line; artefact becomes a CV project + pinned GitHub repo; LinkedIn aligned.
- CV header/summary already drafted to the GenAI framing (awaiting Yan's yes since 28 Nov).

### Phase 4 — Outreach unpauses (early 2027)
- Directive #34: cold-mail professors ONLY when the learning/artefact phase is ready. Until then, daily professor research keeps running (Bengaluru first — IISc, IIIT Bangalore — then national).
- Priority targets already shortlisted: IIT Roorkee SPARK (verified eligible at CGPA 8.53 vs the 8.5 bar; ₹3,000/week; 5 faculty preferences — Raksha Sharma, Tapas Nayak, Gaurav Kumar Nayak, Sparsh Mittal among them); IIIT Hyderabad LTRC (Hrishikesh Terdalkar — openly invites undergrads; RAG/GraphRAG + LLM evaluation); NITK (Sowmya Kamath — RAG).
- Parallel free/remote Tier A: **GSoC 2027** and **LFX Mentorship Spring 2027** — no CGPA gate, no college permission needed.

### Phase 5 — First research internship (Summer 2027)
- Target: an IIT/NIT research internship (SPARK or cold-mail route) and/or GSoC/LFX. This is the first external proof point.
- NOT targets: SRFP 2027 (dropped by Yan, 26 Nov 2026 — closed); SURGE IIT Kanpur (needs 3rd year completed — moves to Summer 2028).

### Phase 6 — The flip (3rd year, 2027–28)
- Track B balance flips: DSA/coding-interview preparation takes the larger share (from ~40% to the majority), research continues at maintenance level.
- More papers, a second artefact or a publication-grade extension of the RAG work if the internship produces one.

### Phase 7 — Product-company season (Summer 2028)
- FAANG/MAANG internship applications with: research internship(s) on the CV, an evaluated RAG artefact, papers read and listed, PyTorch/HF skills with evidence, and professor recommendations behind them.

## Standing guardrails (Yan's directives)
- **Fee rule (#36):** no pay-to-join internship/training above ₹3,000 — and even ≤₹3,000 only from an esteemed institution.
- **College survival mode:** degree is the safety net; subjects triaged (real learning for AI-relevant ones, minimum viable effort elsewhere); no plan may depend on college professors' goodwill or college permission at application stage.
- **Learning method (#35):** one concept at a time, why-before-how, in chat; only correct answers close a lesson.
- **Records + PDFs (#42):** every lesson recorded; a compiled reference PDF with diagrams at the end of each full skill; teaching prepared from top online references and most-starred topic repos.
- **Milestones (#33):** CV/GitHub/LinkedIn updated at major milestones, only with Yan's approval.
- **Daily rhythm:** evening lesson 6 PM IST (+7/8 PM nudges); DSA 45–60 min/day in the weekly rhythm; professor research daily until first cold mail.

## What success looks like at each checkpoint
| When | Proof |
|---|---|
| 31 Dec 2026 | RAG artefact repo live with evaluation results |
| Jan 2027 | CV carries PyTorch/HF + artefact, all evidence-backed |
| Early 2027 | First cold mails sent with artefact attached |
| Summer 2027 | Research internship (IIT/NIT) or GSoC/LFX completed |
| Summer 2028 | FAANG/MAANG internship applications from a position of proof |
