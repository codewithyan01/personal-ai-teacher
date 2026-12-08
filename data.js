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
  lastSynced: "9 December 2026",
  syncSource: "Learning Progress Log and WhatsApp lesson thread",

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
        note: "Done 7 December 2026. Retrieval: Hit@1 19/30 (63%), Hit@5 25/30 (83%); the five misses (Q5, Q10, Q21, Q24, Q27) are definition/comparison questions whose vocabulary spreads across neighbouring chunks. Generation: RAG fully grounded 0/30, partly 3/30, failed 27/30; baseline 0/30 — the bottleneck is the generator (distilgpt2 greedy repetition loops), not the retriever. The generator improvement is a named January step."
      },
      {
        name: "Phase 4 — Write-up", dates: "28–31 Dec", status: "current",
        note: "README draft written 7 December 2026, awaiting Yan's review; nothing published anywhere. Code understanding pass under way: embed_passages.py closed 8 December 2026 (WhatsApp); retrieve.py Parts 1–2 taught, three checks open — the [1] micro-check and two scoring dry-runs — no advance to evaluate.py until they close. Then the GitHub repo + CV/LinkedIn wording, proposed by Muse and applied only with Yan's approval."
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
    },
    {
      date: "Jan 2027",
      text: "PyTorch goes on the CV only when the RAG artefact exists as evidence — not before."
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
    desc: "Daily research on professors who publicly invite interns. Outreach is paused until the RAG artefact exists.",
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
    title: "Learning Journal — Data Structures & Algorithms",
    cat: "Journals",
    desc: "Drills alongside the main track, 45–60 minutes a day. Not started yet.",
    file: "files/journal-dsa.md",
    view: "view/journal-dsa.html"
  },
  {
    title: "Learning Journal — Research Papers",
    cat: "Journals",
    desc: "Papers 1\u20133 complete (\u201CAttention Is All You Need\u201D; GPT-3; RAG).",
    file: "files/journal-research-papers.md",
    view: "view/journal-research-papers.html"
  }
];
