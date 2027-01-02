/* =====================================================================
   PERSONAL AI TEACHER — PROGRESS DATA
   ---------------------------------------------------------------------
   This file is the "backend" of the site: ALL variable learning state
   lives here and nowhere else. index.html renders from this object.

   HOW TO UPDATE (after a lesson, or when Yan says so):
     1. Edit only the fields that changed below (e.g. flip a concept's
        "status" from "current" to "closed", update "closedNote",
        replace the "openCheck" block, advance a RAG phase).
     2. Update "lastSynced" to the new date.
     3. Copy any new/changed documents into files/ (same filenames).
     4. Commit + push -> GitHub Pages redeploys automatically.

   Status values used: "closed" | "current" | "waiting" | "todo" | "done"
   ===================================================================== */

var PROGRESS = {

  /* When this page was last synced with Yan's real lesson state,
     and from where that state was read. */
  lastSynced: "3 January 2027",
  syncSource: "Learning Progress Log and the AI STUDY / WhatsApp lesson threads",

  /* ---------- NOW: current focus (shown first on the page) ---------- */
  now: {
    date: "2 January 2027",
    headline: "Theory grind for Second IA \u2014 DSA Module 3 second half to Module 5 started, Java exception checks still open",
    items: [
      "2 January evening lesson (AI STUDY + WhatsApp): Java exception-handling recap (try attempts, throw skips the rest of try, catch handles cleanly), framed as direct Java Second IA material for 7 January, and the same 3 checks open since 30 December re-asked in simpler form. A 7 PM nudge went out; no reply to the checks, and no 8 PM nudge was sent because Yan was actively studying DSA in the exam chat. Status stays awaiting answers, recap and re-ask next session, no advance and no pile-up. Articulation Piece 1 checks stay parked until after the theory internals.",
      "2 January, exam study chat: Yan asked for DSA preparation from Module 3 second half through Module 5. Map given (linked lists advanced, trees, graphs/hashing/case studies; BST, AVL, hashing and articulation as revision), and Piece 1 \u2014 doubly linked list \u2014 taught: prev/next pointers, insert at beginning and end, delete in O(1) given the node, and the memory/pointer-updates trade-off. Its 3 closing checks are unanswered.",
      "No code was written, run or changed by Yan on 2 January (the doubly linked list code was shown in teaching only), so no new coding handbook was due.",
      "Professor watch, Entry 45 (2 January): the IIT Roorkee SPARK 2027 check could not be completed (search rate limit), so no conclusion was drawn and it is to be retried next run. The Professor Research Log in the Library is now current through Entry 45.",
      "Ahead: Second IA papers 5 January Discrete Maths + DSA, 6 January OS + DDCO, 7 January Java OOPs + Technical English (9:00-10:30 AM and 2:00-3:30 PM; seated 20 minutes before or not allowed). College study only until internals are done. NumPy check (emb[5].shape) still open; next major project stays Persona Persistence in Small Language Models, after internals."
    ],
    stats: [
      { value: "4", label: "papers complete" },
      { value: "30/30", label: "RAG v2 Hit@1" },
      { value: "18 \u2192 26/30", label: "grounded, token-matched v1\u2192v2" },
      { value: "0/4 \u2192 4/4", label: "held-out refusals after LoRA" }
    ]
  },

  /* ---------- Fine-tuning practical (current block) ---------- */
  fineTuning: {
    name: "Fine-tuning practical",
    block: "LoRA on Qwen2.5-0.5B-Instruct, Yan typing on the LOQ",
    concepts: [
      {
        id: "C1", title: "The dataset and an honest test", status: "closed",
        note: "Closed 26 December 2026. One training example is a prompt (rule + passage + question, the same shape the RAG builds) paired with the ideal answer — passage facts only, or 'not in the notes' — so fine-tuning teaches behaviour, not facts. An 80/20 train/held-out split keeps an unseen exam locked away; before/after is measured on the same held-out set; the existing 30 evaluation questions stay test-only; overfitting is memorising the practice set until new questions get worse."
      },
      {
        id: "C2", title: "Building the dataset", status: "closed",
        note: "Closed 26 December 2026. 100 examples in total, about 20 of them refusals ('not in the notes'), split 80 train / 20 held-out and kept clear of the 30 evaluation questions."
      },
      {
        id: "C3", title: "How training works", status: "closed",
        note: "Closed 26 December 2026. Loss measures wrongness, gradients say which way to turn each knob, and with LoRA only the A and B adapter matrices train while the base model stays frozen. Too many passes over a small dataset overfits."
      }
    ],
    next: "Complete 26 December 2026: LoRA trained on the LOQ (r=8, \u03b1=16, q_proj/v_proj, 3 epochs, lr 1e-4, prompt masked; 540,672 of 494,573,440 parameters trainable = 0.11%; loss 0.891 \u2192 0.272). Held-out refusals 0/4 \u2192 4/4; answerable 11 fully / 5 partly / 0 wrong after. Adapter kept separate from Qwen, not merged. Next block: Persona Persistence in Small Language Models, after the OS presentations (28\u201331 December)."
  },

  /* ---------- Papers track ---------- */
  papers: [
    {
      n: 1,
      title: "Attention Is All You Need",
      status: "closed",
      note: "Complete — all four concepts closed with checks passed on 27 November 2026."
    },
    {
      n: 2,
      title: "GPT-3 — Language Models are Few-Shot Learners",
      status: "closed",
      note: "Complete — all four concepts closed with checks passed on 4 December 2026 (next-token prediction at scale, in-context learning, decoder-only architecture, results and hallucination)."
    },
    {
      n: 3,
      title: "RAG — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      status: "closed",
      note: "Complete — all four concepts closed with checks passed on 4 December 2026 (the closed-book problem, DPR + BART architecture, marginalisation training, results and the two failure buckets — the artefact's failure taxonomy). Recorded on GitHub and the CV with Yan's approval."
    },
    {
      n: 4,
      title: "LoRA — Low-Rank Adaptation of Large Language Models",
      status: "closed",
      note: "Complete — all four concepts closed with checks passed on 22 December 2026, Concepts 1–4 in one sitting (freeze W and train a low-rank A+B adapter; B starts at zero so training begins from the untouched base model; α/r scaling and merging; Wq/Wv placement, ~10,000× fewer trainable numbers, checkpoint 350 GB → 35 MB, quality matched full fine-tuning). GitHub README and CV lines approved by Yan and applied on 24 December 2026; LinkedIn updated the same evening (four papers, RAG Hit@5 83% and grounded 3/30 to 17/30 with the Qwen swap). Next: the fine-tuning block practical — small dataset, training loop with PyTorch Lesson 2 woven in, before/after evaluation on held-out questions."
    }
  ],

  /* ---------- Current skill: PyTorch, Lesson 1 ---------- */
  skill: {
    name: "PyTorch",
    lesson: "Lesson 1",
    concepts: [
      {
        id: "C1", title: "Tensors and shape", status: "closed",
        note: "Closed 27 November 2026."
      },
      {
        id: "C2", title: "Elementwise vs matrix multiplication", status: "closed",
        note: "Closed 29 November 2026. Attention scores = Q @ Kᵀ."
      },
      {
        id: "C3", title: "Autograd", status: "closed",
        note: "Closed 2 December 2026 after a from-zero restart: weight = a knob, loss = wrongness, gradient = the slope, autograd = automatic gradients."
      },
      {
        id: "C4", title: "The training loop", status: "closed",
        note: "Closed on the night of 3–4 December 2026 — all three checks answered correctly in WhatsApp (chain-rule gradient, the update rule, zero_grad())."
      },
      {
        id: "C5", title: "nn.Module — packaging the knobs", status: "closed",
        note: "Closed 4 December 2026 (~03:40 IST, WhatsApp) — the __init__-vs-forward distinction landed: creating the model builds the kitchen, calling it follows the recipe. Lesson 1 complete.",
        owned: [
          "nn.Linear computes out = x @ W + b",
          "W is a matrix of knobs — every output has its own weights for every input",
          "b (the bias) lifts: it shifts the output by a fixed amount, like the +32 in °F = 1.8 × °C + 32",
          "x is the input; a batch is examples fed in together — [5, 4] means 5 examples, 4 numbers each",
          "Shape rule: the batch number rides through untouched, only the features change — [5, 4] → Linear(4, 3) → Linear(3, 2) → [5, 2]",
          "optimizer.step() turns ALL knobs, because the optimizer holds model.parameters() — every knob registered inside the model"
        ]
      }
    ],

    /* The single open check, shown in the "waiting on you" card.
       Set to null when nothing is open. */
    openCheck: null
  },

  /* ---------- Current skill block: Hugging Face foundations ----------
     Pulled forward on 4 December 2026 — the RAG artefact build follows
     as soon as this block closes. A reference PDF closes the block. */
  hf: {
    name: "Hugging Face Transformers",
    block: "Foundations block",
    concepts: [
      {
        id: "C1", title: "What Hugging Face is — the Hub and the library", status: "closed",
        note: "Closed 4 December 2026. The Hub stores pre-trained models (architecture + weights + tokenizer); the library holds the architecture code and loading machinery and assembles the model."
      },
      {
        id: "C2", title: "Pipelines", status: "closed",
        note: "Closed 4 December 2026. One call — tokenizer → model → decoding; the task string picks the job, model= picks the weights."
      },
      {
        id: "C3", title: "Tokenizers and embeddings", status: "closed",
        note: "Closed 4 December 2026. Subword tokenizers (tokens = words × 1.33); embeddings group similar meanings, dot-product scores rank passages; passage embeddings are computed once at build time and stored as the index."
      },
      {
        id: "C4", title: "The generator, up close", status: "closed",
        note: "Closed 6 December 2026 — all three checks answered correctly: greedy (always pick the top word) over sampling for a study helper that must quote the notes the same way every time; prompt order rule → passages → question, question last because the model answers what comes last; token budget 500 of 512 — fits with 12 to spare. Hand-loaded with AutoTokenizer + AutoModelForCausalLM (distilgpt2); near-greedy decoding; one prompt built from instruction + top-K passages + question. Hugging Face foundations block complete."
      }
    ],

    /* The single open check, shown in the "waiting on you" card.
       Set to null when nothing is open. */
    openCheck: null
  },

  /* ---------- December project: RAG evaluation artefact ---------- */
  rag: {
    title: "December RAG artefact — evaluation over the Operating Systems Module 1 notes",
    phases: [
      {
        name: "Phase 0 — Corpus and evaluation set", dates: "1–3 Dec", status: "done",
        note: "Done. Module 1 notes (61 pages, ~11,300 words) chunked into 20 passages along section boundaries; 30 evaluation questions with gold answers — approved by Yan on 4 December 2026."
      },
      {
        name: "Phase 1 — Finish the foundations", dates: "4–11 Dec", status: "done",
        note: "Done. PyTorch Lesson 1 complete; the Hugging Face foundations block closed on 6 December 2026 — all four concepts closed with checks passed, reference PDF delivered. The artefact build setup is verified on the LOQ (torch 2.15.0+cpu, transformers 5.26.0, sentence-transformers 6.3.0; corpus in place)."
      },
      {
        name: "Phase 2 — Build", dates: "12–20 Dec", status: "done",
        note: "Done — build complete 7 December 2026, ahead of the 12–20 Dec window. Yan ran all five scripts on the LOQ: embed_passages.py (20 passages → (20, 384) embeddings), retrieve.py (Q1's top hit M1-C001 at 0.485), evaluate.py (Hit@1 19/30 = 63%, Hit@5 25/30 = 83%, above the 80% target), answer.py (distilgpt2, correct grounded answer for Q1) and gen_eval.py (all 30 questions, RAG vs no-retrieval baseline)."
      },
      {
        name: "Phase 3 — Evaluation", dates: "21–27 Dec", status: "done",
        note: "Done 7 December 2026. Retrieval: Hit@1 19/30 (63%), Hit@5 25/30 (83%); the five misses (Q5, Q10, Q21, Q24, Q27) are definition/comparison questions whose vocabulary spreads across neighbouring chunks. Generation (distilgpt2): RAG fully grounded 0/30, partly 3/30, failed 27/30; baseline 0/30 — the bottleneck is the generator (greedy repetition loops), not the retriever. The generator upgrade was pulled forward from January at Yan's word and completed 9 December 2026: the repetition-guard experiment killed the loops in all 60 answers but groundedness fell 3/30 to 0/30; the Qwen2.5-0.5B-Instruct swap fixed it — grounded answers 3/30 to 17/30, with the first fully-grounded answers (Q1, Q22); the guard on Qwen is mildly harmful (fully grounded 2 to 0); an abstention instruction was ignored 0/5 at 0.5B. Working build (study_helper.py, 150-token budget) verified the same day."
      },
      {
        name: "Phase 4 — Write-up", dates: "28–31 Dec", status: "done",
        note: "Done. Final README published with the repo 9 December 2026 — repo live, public and pinned; profile README Mission 003; LinkedIn project + skills; CV v3 updated. Code understanding pass complete 9 December 2026 — Yan can explain all five scripts end to end. Teaching pass over the new generator lines (repetition guard + Qwen swap + study_helper.py) COMPLETE 15 December 2026 — all three checks closed in AI STUDY (guard removed the looping accident and the true grounded score 0 showed; the swap to Qwen fixed looping, 0.025 vs 0.63 unguarded; Q1 stopped at 32 of 150 tokens on its end-of-turn token), plus his own follow-up: guard on Qwen drops fully grounded answers 2 to 0 because the penalty taxes passage words. Next block chosen the same evening: fine-tuning (LoRA) with PyTorch Lesson 2 woven in, starting 16 December; LoRA paper started in parallel."
      },
      {
        name: "Phase 5 — v2 re-chunk, LoRA adapter, close-out", dates: "26 Dec", status: "done",
        note: "Done 26 December 2026. v2 re-chunking (20 passages to 72 chunks, ~180 words, section headers) took retrieval to Hit@1/Hit@2/Hit@5 30/30 (parent-level scoring) and grounded answers to 26/30 (plain Qwen). The LoRA adapter (trained the same day) took held-out refusals 0/4 to 4/4; the full 2x2 (plain/adapter x v1/v2 chunks: 18 at matched 150-token budget, 17, 26, 25 grounded of 30) shows chunking was the groundedness win (token-matched gain 18 to 26, +8) and the adapter\u2019s win is refusal behaviour plus conciseness. Artefact declared closed and published: codewithyan01/rag-os-study-helper (src/data/results/docs), GitHub Missions 003+004 merged, CV/GitHub/LinkedIn updated with Yan\u2019s approval. Coding handbook PDF in the Library explains every step."
      }
    ]
  },

  /* ---------- Just-in-time topics (later, on purpose) ---------- */
  justInTime: [
    "NumPy — inside PyTorch, as it comes up",
    "Pandas and Matplotlib — on Yan's own RAG evaluation data, in December",
    "Probability and statistics — foundations from the data-science course sections",
    "Data structures and algorithms — 45–60 minutes a day, alongside the research track"
  ],

  /* ---------- Milestones ---------- */
  milestones: [
    {
      date: "1 Jan 2027",
      text: "Theory grind begins: Yan skipped both the DDCO and Competitive Programming labs and focused on the Second IA theory papers (5 January Discrete Maths + DSA, 6 January OS + DDCO, 7 January Java OOPs + Technical English). Second IA Grind Plan and Discrete Maths Starter Sheet delivered and added to the Library (exact Discrete Maths module list still unverified). Evening Java exception-handling checks re-asked in AI STUDY and on WhatsApp, no reply by 8 PM, still awaiting answers."
    },
    {
      date: "31 Dec 2026",
      text: "Java lab not given; Yan chose to skip DDCO and prep Competitive Programming for 1 January. DDCO Logisim Lab Eve Sheet delivered (standard set, not record-exact) and a CP Lab Eve Pack built from his list photos: 18 full C programs, 4a-12b, compile-tested with sample input/output, plus an 8-page CP Lab Coding Handbook PDF \u2014 all in the Library. Evening exception-handling checks parked by Yan for tonight; no 8 PM nudge."
    },
    {
      date: "30 Dec 2026",
      text: "DSA lab finished, Yan reported 28/50. Java Lab Eve Sheet and Java Lab Coding Handbook PDF added to the Library for the 31 December Java lab; evening lesson taught exception handling (try/throw/catch) in AI STUDY and on WhatsApp, checks open. Late-night exam-chat work rebuilt multithreading MT1-MT4 and all five Swing programs in Yan's record style (Runnable with constructor-passed value; extends JFrame, setLayout(null), setBounds, full ActionListener), checks open."
    },
    {
      date: "29 Dec 2026",
      text: "DSA lab eve: Lab Eve Sheet for record Programs 6-10 delivered (revision order 6-7-9-8-10) and added to the Library with a DSA Lab Coding Handbook PDF. Exam-chat teaching covered AVL rotation key position, printTree, and the full Merkle Tree concept (Program 10); their closing checks are open. Evening articulation Piece 1 checks re-asked in AI STUDY and on WhatsApp, no reply by 8 PM, still awaiting answers. DSA lab Wednesday 30 December."
    },
    {
      date: "28 Dec 2026",
      text: "RAG project full report produced (11 pages: architecture, built-vs-downloaded parts, every experiment including the negative ones, the truncation bug and re-chunking fix, LoRA training, the 2x2 with token-matched 18 to 26, limitations, run commands, viva defence) and added to the Library. Evening articulation Piece 1 checks re-asked, still awaiting answers; OS presentation window 28-31 December opened, lab exams 30 December - 1 January ahead."
    },
    {
      date: "27 Dec 2026",
      text: "OS presentation week set: Team 16 and its fork()/exec() topic confirmed, presentation and notes prepared for the 28\u201331 December window. NumPy basics taught (arrays, .shape, @, np.argsort, np.save/np.load) with the emb[5].shape check open; articulation points Piece 1 chain/square/star checks re-asked in the evening lesson, still awaiting answers. Token-matched correction recorded: v1 baseline 18/30, re-chunking gain 18 to 26."
    },
    {
      date: "26 Dec 2026 (night)",
      text: "Next major project locked: Persona Persistence in Small Language Models \u2014 can a 0.5B model hold a consistent self across long conversation, contradiction pressure and memory reset (prompt vs memory-retrieval vs LoRA, one variable at a time)? Literature scan completed the same night: modular brain with bounded self-modification inside; persona drift at 0.5B is largely unmeasured, which is the opening. Starts after the OS 3 D presentations (28\u201331 December), benchmark design first. RAG OS Study Helper v1+v2 closed the same day."
    },
    {
      date: "26 Dec 2026",
      text: "LoRA practical complete and RAG v2 measured: adapter trained on the LOQ (r=8, \u03b1=16, 0.11% trainable, kept separate); held-out refusals 0/4 to 4/4. v2 re-chunking: Hit@1 30/30, grounded 26/30 plain Qwen; 2x2 complete (18 token-matched/17/26/25; re-chunking gain 18 to 26) \u2014 chunking fixed groundedness, the adapter fixed refusal behaviour. Published the same day: rag-os-study-helper repo, GitHub Missions 003+004, CV/LinkedIn lines approved by Yan; RAG + LoRA Coding Handbook added to the Library."
    },
    {
      date: "26 Dec 2026",
      text: "Fine-tuning Concepts 1\u20133 closed in AI STUDY and the hands-on LoRA build started on the LOQ: peft 0.22 installed, 80/20 dataset built clear of the 30 evaluation questions, and the before-baseline measured on the held-out set \u2014 plain Qwen2.5-0.5B-Instruct refused 0 of 4 refusal cases. LoRA training (r and \u03b1) and the after-evaluation are next; the adapter stays separate, not merged."
    },
    {
      date: "24 Dec 2026",
      text: "LoRA recorded everywhere — Yan approved the GitHub README and CV lines, and CV, GitHub and LinkedIn were all updated the same evening to tell the same story: four papers complete, RAG Hit@5 83%, grounded answers 3/30 to 17/30 after the Qwen2.5-0.5B-Instruct swap. Fine-tuning practical Concept 1 checks re-asked as smaller forced choices; still awaiting answers, same three wait on 25 December — no pile-up."
    },
    {
      date: "22 Dec 2026",
      text: "LoRA paper complete — all four concepts closed with checks passed in one sitting, the fourth paper on the track. GitHub README and CV lines proposed (approved and applied 24 December). The fine-tuning block practical opened the same evening: Concept 1, the dataset and an honest test, three checks awaiting answers."
    },
    {
      date: "15 Dec 2026",
      text: "Generator-upgrade teaching pass complete — all three checks closed (guard removed the looping accident, true grounded score 0; Qwen swap fixed looping; end-of-turn token). Yan chose the fine-tuning block next (LoRA, PyTorch Lesson 2 woven in, before/after evaluation) over RAG failure analysis and RAG v2, kept the paper track open in parallel, and started the LoRA paper the same night — Concept 1 taught, checks open."
    },
    {
      date: "9 Dec 2026",
      text: "RAG artefact published — repo live and pinned; profile README Mission 003; LinkedIn project + skills; CV v3 updated (RAG project entry + PyTorch / Hugging Face / Sentence-Transformers skills line, ahead of the January plan). First cold mails went out the same day — the directive #34 gate is met."
    },
    {
      date: "9 Dec 2026",
      text: "Code understanding pass complete — Yan can explain all five RAG scripts end to end (embed_passages, retrieve, evaluate, answer, gen_eval)."
    },
    {
      date: "9 Dec 2026",
      text: "Generator upgrade — Qwen2.5-0.5B-Instruct swap: grounded answers 3/30 to 17/30, with the first fully-grounded answers (Q1, Q22). Repetition guard tested and set aside: it killed the loops but not the ignorance. Abstention instruction had no effect at 0.5B. Working study_helper.py verified."
    },
    {
      date: "8 Dec 2026",
      text: "Code understanding pass under way — embed_passages.py closed in WhatsApp (8 Dec); retrieve.py Parts 1–2 taught with three checks still open (the [1] micro-check and two scoring dry-runs). No advance to evaluate.py until they close."
    },
    {
      date: "7 Dec 2026",
      text: "RAG artefact build complete (v1) — all five scripts written and run by Yan on the LOQ: retrieval Hit@1 19/30 (63%), Hit@5 25/30 (83%), above the 80% target; generation evaluation shows the bottleneck is the distilgpt2 generator, not the retriever. README draft awaiting his review; the understanding pass opens at the 8 Dec 6 PM lesson."
    },
    {
      date: "6 Dec 2026",
      text: "Hugging Face foundations block complete — all four concepts closed with checks passed; the reference PDF closes the block, and the RAG artefact build setup is verified on the LOQ."
    },
    {
      date: "4 Dec 2026",
      text: "RAG paper complete — all four concepts closed with checks passed; the third paper on the track, and the theory behind the December artefact. Recorded on GitHub and the CV with Yan's approval."
    },
    {
      date: "4 Dec 2026",
      text: "GPT-3 paper complete — all four concepts closed with checks passed; the second paper on the track."
    },
    {
      date: "4 Dec 2026",
      text: "PyTorch Lesson 1 complete — all five concepts closed, the last one (nn.Module) in WhatsApp in the small hours of 4 December."
    },
    {
      date: "27 Nov 2026",
      text: "\u201CAttention Is All You Need\u201D finished — recorded on GitHub (\u201CPapers I've Studied\u201D) and on the CV, with Yan's approval."
    }
  ]
};

/* ---------- Library catalogue ----------
   file: the real file under files/ (a working download).
   view: readable HTML view under view/ (generated from the same file). */
var LIBRARY = [
  {
    title: "PyTorch Lesson 1 Reference (PDF)",
    cat: "References",
    desc: "The keep-forever reference for PyTorch Lesson 1 — ten pages, Concepts 1–5, with diagrams and the full Q&A doubt-clearing section. Final version, updated when Lesson 1 closed on 4 December 2026.",
    file: "files/PyTorch_Lesson1_Reference.pdf",
    view: null
  },
  {
    title: "Papers Learning Journal (PDF)",
    cat: "References",
    desc: "The professional study record for the paper track — Attention, GPT-3 and RAG: paper summaries, key concepts, self-assessment questions and answers, doubts and resolutions, and a record-of-completion table. Completed 4 December 2026.",
    file: "files/Papers_Learning_Journal.pdf",
    view: null
  },
  {
    title: "Hugging Face Foundations Reference (PDF)",
    cat: "References",
    desc: "The keep-forever reference for the Hugging Face foundations block — eleven pages: the Hub and the library, pipelines, tokenizers and embeddings, and the generator up close, with diagrams and the full Q&A doubt-clearing section. Final version, delivered when the block closed on 6 December 2026.",
    file: "files/HuggingFace_Foundations_Reference.pdf",
    view: null
  },
  {
    title: "Learning Progress Log",
    cat: "Logs",
    desc: "Every lesson and check result, recorded as it is taught.",
    file: "files/Learning_Progress_Log.md",
    view: "view/learning-progress-log.html"
  },
  {
    title: "Roadmap to AI Engineer",
    cat: "Plans",
    desc: "The full route: papers → IIT research internship → PyTorch/Hugging Face → top product companies.",
    file: "files/Roadmap_To_AI_Engineer.md",
    view: "view/roadmap.html"
  },
  {
    title: "RAG Module 1 — Evaluation Questions",
    cat: "RAG Artefact",
    desc: "The 30 evaluation questions with gold answers and source sections, drafted from the OS Module 1 notes (Phase 0 output — approved by Yan on 4 December 2026).",
    file: "files/RAG-Module1-Eval-Questions.md",
    view: "view/rag-eval-questions.html"
  },
  {
    title: "RAG Artefact Plan (December 2026)",
    cat: "Plans",
    desc: "The five-phase plan for the December RAG evaluation artefact.",
    file: "files/RAG_Artefact_Plan_Dec2026.md",
    view: "view/rag-artefact-plan.html"
  },
  {
    title: "GitHub \u201CPapers I've Studied\u201D Template",
    cat: "References",
    desc: "The README entry format used for each finished paper on Yan's GitHub profile.",
    file: "files/GitHub_Papers_Template.md",
    view: "view/github-papers-template.html"
  },
  {
    title: "Professor Research Log",
    cat: "Logs",
    desc: "Daily research on professors who publicly invite interns. First cold mails sent 9 December 2026 (Pruthi, Saha, Mittal, Kamath, Dandapat, Nayak; Terdalkar form submitted); follow-ups due 23 December 2026 if silent. ICTS Bhatt Fellowship dropped 14 December 2026 — no referee-requiring programmes for now. 16 December re-checks: no 2027 call yet for the IIT Madras Summer Fellowship (expected Feb 2027; 3rd-year rule makes it a Summer 2028 target) or the IISER Mohali Summer Research Program (expected Feb–Apr 2027). 17 December re-check: no 2027 call yet for ISKool or the IISER Kolkata Summer Research Programme return. 18 December re-check: TIFR-Mumbai VSRP still suspended until further notice, no 2027 call. 19 December re-check: IISER Tirupati — no named new CS/NLP hires and no 2027 summer programme call announced. 20 December re-check: IISER Thiruvananthapuram — no new named NLP appointee and no SVP 2027 call announced (dormant since 2020). 21 December re-check: LFX Mentorship 2027 Term 1 (CNCF) dates announced — mentee applications 3–16 February 2027, term 8 March–28 May 2027; term overlaps the 4th semester and project hours are unknown until late January, so fit is unverified. 22 December re-check: Google Summer of Code 2027 exact timeline announced — contributor applications 15–30 March 2027, accepted organisations published 18 February 2027; coding from 24 May 2027 overlaps the 4th-semester term, so project fit is unverified until February. 23 December re-check: IIT Roorkee SPARK 2027 — no announcement found on the official Careers page (no dates or 2027 wording); the SPARK portal could not be read (certificate expired 1 Nov 2026, not bypassed), so re-check in February 2027. 24 December re-check: IIT Hyderabad SURE 2027 — no announcement yet on the official portal (only the 2026 cycle results notice) or the EE Research Positions page; call expected February–March 2027, top-20%-of-class condition to verify. 25 December re-check: IIIT Bangalore SRIP 2027 — no announcement yet on the official page (still only the SRIP 2025 call); call expected March–April 2027, and on the 2025 pattern its mid-May to end-July run with four mandatory on-campus weeks would fall inside the 4th-semester term, so leave/NOC feasibility and exact 2027 dates must be checked when it opens. 26 December re-checks: IISER Pune Summer Student Programme 2027 and IISER Bhopal Summer Internship 2027 \u2014 no 2027 call announced on either official page (expected Feb/Mar 2027); on past patterns both run mid/late-May to late July, inside the 4th-semester term, so leave/NOC feasibility must be checked when they open. 27 December re-checks: IISER Kolkata Summer Research Programme and ISKool 2027 \u2014 no 2027 call announced on either official page (programme page still shows the not-conducted-in-2026 notice with 2025 dates; ISKool lists no 2027 school); June\u2013July patterns fall inside the 4th-semester term, so leave/NOC feasibility must be checked when calls open. 28 December re-check: IIT Delhi SRFP 2027 \u2014 no 2027 call announced (expected Feb\u2013Mar 2027). 29 December re-check: IIT Madras Summer Fellowship Programme 2027 \u2014 no 2027 call announced (expected early Feb 2027); its completed-6th-semester rule keeps Yan ineligible for Summer 2027, so it stays a Summer 2028 target. 30 December re-check: TIFR-Mumbai VSRP still suspended until further notice, no 2027 call. 31 December re-check: IISER Tirupati \u2014 no named new CS/NLP hires and no 2027 summer programme call announced. 1 January re-check: IISER Thiruvananthapuram \u2014 no NLP/LLM/GenAI faculty on the Data Science list and no SVP 2027 call (dormant since the cancelled 2020 edition). 2 January: IIT Roorkee SPARK 2027 check incomplete (search rate limit), no conclusion drawn, to be retried next run.",
    file: "files/Professor_Research_Log.md",
    view: "view/professor-research-log.html"
  },
  {
    title: "Learning Journal — PyTorch",
    cat: "Journals",
    desc: "The PyTorch doubt journal: Lesson 1 complete — all five concepts closed.",
    file: "files/journal-pytorch.md",
    view: "view/journal-pytorch.html"
  },
  {
    title: "Learning Journal — Operating Systems",
    cat: "Journals",
    desc: "Module 1 corpus and the 30-question evaluation set, recorded for the RAG artefact.",
    file: "files/journal-operating-systems.md",
    view: "view/journal-operating-systems.html"
  },
  {
    title: "LoRA Reference Sheet",
    cat: "References",
    desc: "One-page visual reference for the LoRA paper (Hu et al., 2021): freeze W, train A+B, alpha/r knob, merge vs separate adapter. Concepts 1-4 closed 22 December 2026.",
    file: "files/LoRA_Reference_Sheet.png",
    view: "files/LoRA_Reference_Sheet.png"
  },
  {
    title: "Learning Journal — Data Structures & Algorithms",
    cat: "Journals",
    desc: "Drills alongside the main track, 45–60 minutes a day. Not started yet.",
    file: "files/journal-dsa.md",
    view: "view/journal-dsa.html"
  },
  {
    title: "Learning Journal — Research Papers",
    cat: "Journals",
    desc: "Papers 1–4 complete (Attention Is All You Need; GPT-3; RAG; LoRA, closed 22 December 2026). Next: the fine-tuning block practical.",
    file: "files/journal-research-papers.md",
    view: "view/journal-research-papers.html"
  },
  {
    title: "RAG + LoRA Coding Handbook",
    cat: "References",
    desc: "Every step, how it works: RAG v1 scripts block by block, the truncation flaw, v2 re-chunk (30/30 Hit@1, 26/30 grounded), LoRA dataset/training (0/4 to 4/4 refusals, 0.11% trainable), rerun recipe, viva defence, glossary. 26 December 2026.",
    file: "files/RAG_LoRA_Coding_Handbook.pdf",
    view: "files/RAG_LoRA_Coding_Handbook.pdf"
  },
  {
    title: "LoRA + RAG v2 Write-up (26 Dec 2026)",
    cat: "RAG Artefact",
    desc: "The close-out write-up: LoRA before/after (refusals 0/4 to 4/4), RAG v2 re-chunk (Hit@1 30/30, grounded 26/30), the full 2x2, and the honest conclusion \u2014 chunking fixed groundedness, the adapter fixed refusal behaviour.",
    file: "files/LoRA_RAG_v2_Writeup_2026-12-26.md",
    view: "view/lora-rag-v2-writeup.html"
  },
  {
    title: "Brain for AI — Persona Persistence Research (26 Dec 2026)",
    cat: "Plans",
    desc: "Literature scan for the next major project, Persona Persistence in Small Language Models: persona drift is four different failures, 0.5B drift is largely unmeasured, modular brain with bounded self-modification inside, and the designed first experiment (deterministic probes, four arms, turns 0\u201332).",
    file: "files/Brain_for_AI_Research_2026-12-26.md",
    view: "view/brain-for-ai-research.html"
  },
  {
    title: "RAG Project Full Report (PDF, 28 Dec 2026)",
    cat: "RAG Artefact",
    desc: "The complete 11-page report on the RAG OS Study Helper: headline results (Hit@1 19 to 30/30, grounded 18 to 26/30 token-matched, refusals 0/4 to 4/4, 0.1093% of weights trained), what was built vs downloaded, architecture, evaluation design, every experiment including negative results, the truncation bug and re-chunking fix, LoRA training, the 2x2, limitations, how to run it, and a 10-question viva defence.",
    file: "files/RAG_Project_Full_Report.pdf",
    view: "files/RAG_Project_Full_Report.pdf"
  },
  {
    title: "DSA Lab Eve Sheet (29 Dec 2026)",
    cat: "References",
    desc: "One-sheet revision for the 30 December DSA lab: record Programs 6-10 (BST, AVL, articulation points, hashing, Merkle Tree), revision order 6-7-9-8-10, traps and one dry run each.",
    file: "files/DSA_Lab_Eve_Sheet_29Dec.md",
    view: null
  },
  {
    title: "DSA Lab Coding Handbook (PDF, 29 Dec 2026)",
    cat: "References",
    desc: "Coding handbook for record Programs 6-10 after the 29 December lab-eve sessions: how each program works, AVL key position and t2, printTree, Merkle Tree concept and code map, dry runs, viva defence, glossary, and the checks still open.",
    file: "files/DSA_Lab_Coding_Handbook_2026-12-29.pdf",
    view: null
  }  ,
  {
    title: "Java Lab Eve Sheet (30 Dec 2026)",
    cat: "References",
    desc: "One-sheet revision for the 31 December Java OOPs lab: five patterns (Exception, Abstract class, Interface, Swing skeleton, Multithreading), tonight's order and the traps that cost marks.",
    file: "files/Java_Lab_Eve_Sheet_30Dec.md",
    view: null
  },
  {
    title: "Java Lab Coding Handbook (PDF, 30 Dec 2026)",
    cat: "References",
    desc: "Coding handbook after the 30 December Java sessions: exception try/throw/catch dry runs, abstract vs interface, the Swing skeleton, multithreading in Yan's record Program 9 style (Runnable, constructor-passed value, MT1-MT4), traps, viva defence, glossary and the checks still open.",
    file: "files/Java_Lab_Coding_Handbook_2026-12-30.pdf",
    view: null
  }
  ,
  {
    title: "DDCO Logisim Lab Eve Sheet (31 Dec 2026)",
    cat: "References",
    desc: "Logisim revision for the 1 January DDCO lab: standard experiment set 1-12 in build order (titles never extracted, so not record-exact), Logisim basics, traps. Yan decided 31 December to skip DDCO and prep CP; sheet kept for reference.",
    file: "files/DDCO_Logisim_Lab_Eve_Sheet_31Dec.md",
    view: null
  },
  {
    title: "CP Lab Eve Pack (31 Dec 2026)",
    cat: "References",
    desc: "Competitive Programming lab pack from Yan's list photos: 18 full C programs, 4a-12b (1-3 not in photos), each compile-tested and run with sample input/output, tonight's order and viva one-liners.",
    file: "files/CP_Lab_Eve_Pack_31Dec.md",
    view: null
  },
  {
    title: "CP Lab Coding Handbook (PDF, 31 Dec 2026)",
    cat: "References",
    desc: "Coding handbook after the 31 December CP sessions: the four families (two pointers, scan, stack, simulation), every program 4a-12b with idea, full code and sample run, viva traps, glossary and the checks still open. 8 pages.",
    file: "files/CP_Lab_Coding_Handbook_2026-12-31.pdf",
    view: "files/CP_Lab_Coding_Handbook_2026-12-31.pdf"
  }
  ,
  {
    title: "Second IA Grind Plan (1 Jan 2027)",
    cat: "Plans",
    desc: "Day-by-day theory grind for the Second IA papers 5-7 January 2027: paper schedule, priority order by marks per hour, per-subject drill format and open items (Discrete Maths and Technical English materials not yet inventoried).",
    file: "files/Second_IA_Grind_Plan_2027-01-01.md",
    view: null
  },
  {
    title: "Discrete Maths Second IA Starter Sheet (1 Jan 2027)",
    cat: "References",
    desc: "Starter sheet for the 5 January Discrete Maths paper: standard core topics (logic, relations/functions, counting, inclusion-exclusion, recurrences, graph theory), worked examples, and 10 checks with an answer key. Exact module list still unverified; syllabus photo requested to trim it.",
    file: "files/Discrete_Maths_Second_IA_Starter_2027-01-01.md",
    view: null
  }
];
