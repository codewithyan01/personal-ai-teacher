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

const PROGRESS = {

  /* When this page was last synced with Yan's real lesson state,
     and from where that state was read. */
  lastSynced: "4 December 2026",
  syncSource: "WhatsApp lesson progress",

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
      status: "current",
      note: "Next paper in the sequence, once PyTorch Lesson 1 closes."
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
        id: "C5", title: "nn.Module — packaging the knobs", status: "current",
        note: "The final concept of Lesson 1. In progress in WhatsApp.",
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
    openCheck: {
      title: "One micro-check is open — the last one in Lesson 1",
      question: "model = MyModel() — which function ran, __init__ (building the kitchen) or forward (following the recipe)? And later, pred = model(x) — which one runs now?",
      whenClosed: "When this lands, Lesson 1 is complete — and the PyTorch Lesson 1 reference PDF gets its final update, with nn.Module added and the Q&A doubt-clearing section included."
    }
  },

  /* ---------- December project: RAG evaluation artefact ---------- */
  rag: {
    title: "December RAG artefact — evaluation over the Operating Systems Module 1 notes",
    phases: [
      {
        name: "Phase 0 — Corpus and evaluation set", dates: "1–3 Dec", status: "done",
        note: "Done. Module 1 notes (61 pages, ~11,300 words) chunked into 20 passages along section boundaries; 30 evaluation questions with gold answers drafted — awaiting Yan's approval."
      },
      {
        name: "Phase 1 — Finish the foundations", dates: "4–11 Dec", status: "current",
        note: "PyTorch foundations finish in the evening lessons."
      },
      {
        name: "Phase 2 — Build", dates: "12–20 Dec", status: "todo",
        note: "Minimal retriever plus a small, free Hugging Face generator."
      },
      {
        name: "Phase 3 — Evaluation", dates: "21–27 Dec", status: "todo",
        note: "Retrieval hit@3 and hit@5, groundedness, a no-retrieval baseline, and the five worst misses examined."
      },
      {
        name: "Phase 4 — Write-up", dates: "28–31 Dec", status: "todo",
        note: "README and write-up; then the CV/GitHub wording proposal for Yan's approval."
      }
    ]
  },

  /* ---------- Just-in-time topics (later, on purpose) ---------- */
  justInTime: [
    "NumPy — inside PyTorch, as it comes up",
    "Pandas and Matplotlib — on Yan's own RAG evaluation data, in December",
    "Probability and statistics — foundations from the data-science course sections",
    "Data structures and algorithms — 45–60 minutes a day, alongside the research track",
    "Hugging Face Transformers — after PyTorch Lesson 1 closes"
  ],

  /* ---------- Milestones ---------- */
  milestones: [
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
const LIBRARY = [
  {
    title: "PyTorch Lesson 1 Reference (PDF)",
    cat: "References",
    desc: "The keep-forever reference for PyTorch Lesson 1 — six pages, Concepts 1–4, with diagrams. Final update (Concept 5 + Q&A section) lands when Lesson 1 closes.",
    file: "files/PyTorch_Lesson1_Reference.pdf",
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
    desc: "The 30 evaluation questions with gold answers and source sections, drafted from the OS Module 1 notes (Phase 0 output, awaiting approval).",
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
    desc: "The PyTorch doubt journal: Lesson 1, Concepts 1–4 closed, Concept 5 (nn.Module) in progress.",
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
    desc: "Paper 1, \u201CAttention Is All You Need\u201D, complete. GPT-3 next.",
    file: "files/journal-research-papers.md",
    view: "view/journal-research-papers.html"
  }
];
