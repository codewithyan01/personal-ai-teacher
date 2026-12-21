# Personal AI Teacher — Yan's Learning Space

A plain static website (HTML/CSS/JS, no build step) that mirrors Yan's
"Personal AI Teacher" learning space: dashboard on top, library below —
except that here the library holds the **real files**, each with a readable
online view and a working download.

## Structure

```
index.html          Dashboard + library (one page, anchor navigation)
data.js             ALL variable learning state (the "backend")
assets/style.css    Navy/teal study-space styling, light + dark, print rules
files/              The real documents (PDF + Markdown), linked directly
view/               Readable HTML views generated from the files/ Markdown
```

## How updates are made

The site is updated after lessons, or whenever Yan says so:

1. **Edit `data.js`** — it is the only place learning state lives:
   concept statuses (`closed` / `current` / `todo`), the open check,
   RAG phase statuses, papers, milestones, and `lastSynced`.
   index.html renders everything from that one object.
2. **Refresh `files/`** — copy in the newest versions of the documents
   (same filenames). If a Markdown file changed, regenerate its view page
   from it (any Markdown-to-HTML renderer works; keep the page template in
   `view/` — header, back link, download link, same stylesheet).
3. **Commit and push** — GitHub Pages redeploys automatically. No build
   step, no dependencies.

## Hosting (later)

Push this folder as a repository (or repo subfolder) and enable
GitHub Pages. Everything is relative-path based, so it works from a
project subpath (`user.github.io/repo/`) as well as a root domain.

## State

Last synced: **22 December 2026**, from the Learning Progress Log and the AI STUDY / WhatsApp lesson threads —
all three papers (Attention, GPT-3, RAG) complete; PyTorch Lesson 1 complete;
Hugging Face foundations block complete (all four concepts closed 6 December 2026, reference PDF delivered);
RAG artefact build complete v1 (7 December 2026) — retrieval Hit@1 19/30 (63%), Hit@5 25/30 (83%), above the 80% target;
code understanding pass complete 9 December 2026 (Yan can explain all five scripts end to end);
generator upgrade complete 9 December 2026 — Qwen2.5-0.5B-Instruct swap, grounded answers 3/30 to 17/30;
repo live, public and pinned 9 December 2026, profile README Mission 003, LinkedIn project + skills, CV v3 updated;
first cold mails sent 9 December 2026;
teaching pass over the new generator lines COMPLETE 15 December 2026 — all three checks closed;
fine-tuning block chosen next (LoRA + PyTorch Lesson 2, from 16 Dec), paper track kept open in parallel,
LoRA paper (Hu et al., 2021) started 15 Dec — Concept 1 taught, three checks re-asked 16, 17, 18, 19, 20 and 21 Dec, no reply by 8 PM on 21 Dec; same three wait at the 22 Dec lesson.
