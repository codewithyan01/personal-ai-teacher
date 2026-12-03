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

Last synced: **4 December 2026**, from Yan's WhatsApp lesson progress —
PyTorch Lesson 1 at 4 of 5 concepts closed, nn.Module in progress,
one micro-check open; RAG artefact Phase 0 done.
