# Personal AI Teacher — Yan's Learning Space

A plain static website (HTML/CSS/JS, no build step) that mirrors Yan's
"Personal AI Teacher" learning space: dashboard on top, library below —
except that here the library holds the **real files**, each with a readable
online view and a working download.

## Structure

```
index.html          One organised page: Now -> Fine-tuning/LoRA -> Papers ->
                    RAG artefact -> Skills -> Roadmap -> Journals -> Library
                    (grouped + filterable) -> Learning System. Sticky nav
                    with active-section highlight, light/dark toggle.
data.js             ALL variable learning state (the "backend") — var PROGRESS /
                    var LIBRARY, never const (index.html reads window.*)
assets/style.css    Navy/teal study-space styling, light + dark, print rules
files/              The real documents (PDF + Markdown), linked directly
view/               Readable HTML views generated from the files/ Markdown
vercel.json         Static, no-build config so Vercel can serve it as-is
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

## Hosting

Live on GitHub Pages: https://codewithyan01.github.io/personal-ai-teacher/
(repo `codewithyan01/personal-ai-teacher`, main branch, root). Everything is
relative-path based, so it works from a project subpath as well as a root domain.

### Optional: Vercel (Yan's own account, 3 steps)

The site is static with no build step, and `vercel.json` is already in place:

1. Go to vercel.com and sign in (Continue with GitHub).
2. "Add New… -> Project", import `codewithyan01/personal-ai-teacher`.
3. Framework preset: **Other**; leave Build Command and Output Directory
   empty/default, then Deploy. Every future push to `main` redeploys
   automatically, same as GitHub Pages.

## State

Last synced: **26 December 2026**, from the Learning Progress Log and the AI STUDY / WhatsApp lesson threads —
four papers complete (Attention, GPT-3, RAG, LoRA — LoRA Concepts 1–4 closed 22 December 2026, recorded on
CV/GitHub/LinkedIn 24 December); PyTorch Lesson 1 and Hugging Face foundations complete;
RAG artefact evaluated (Hit@5 83%, grounded 3/30 to 17/30 after the Qwen2.5-0.5B-Instruct swap);
fine-tuning Concepts 1–3 closed 26 December 2026 and the hands-on LoRA build started on the LOQ
(peft 0.22, 80/20 dataset clear of the 30 evaluation questions, before-baseline: plain Qwen refused 0/4);
LoRA training and the after-evaluation are next, adapter kept separate, not merged.