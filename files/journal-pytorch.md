# PyTorch — Learning Journal

## Lesson 1
- Concept 1 — Tensors and shape: CLOSED (27 Nov 2026).
- Concept 2 — Elementwise vs matrix multiplication; attention scores = Q @ Kᵀ: CLOSED (29 Nov 2026).
- Concept 3 — Autograd (weight = knob, loss = wrongness, gradient = slope, autograd = automatic gradients): CLOSED (2 Dec 2026, from-zero restart).
- Concept 4 — The training loop (zero_grad → predict → loss → backward → step): CLOSED (night of 3–4 Dec 2026, in WhatsApp — chain-rule gradient, update rule, overshooting, .grad accumulation all answered).
- Concept 5 — nn.Module (packaging the knobs): CLOSED (4 Dec 2026, ~03:40 IST, WhatsApp). Owned: nn.Linear as out = x @ W + b (W a matrix of knobs, b the bias lift, x the input); batch = examples fed together ([5, 4] = 5 examples × 4 numbers); shape rule (batch rides through, features shrink: [5, 4] → [5, 2]); optimizer.step() turns ALL knobs because the optimizer holds model.parameters(); and the final distinction — `model = MyModel()` runs __init__ (builds the kitchen), `model(x)` runs forward (follows the recipe) — taught with PyTorch's official "Build the Neural Network" tutorial as reference.
- **Lesson 1 COMPLETE (4 Dec 2026)** — all 5 concepts closed. The reference PDF's final update (Concept 5 + the Q&A doubt-clearing section, directive #43) is the follow-on deliverable. Next on the track: the GPT-3 paper.

Reference: PyTorch Lesson 1 Reference PDF (10 pages, Concepts 1–5, with diagrams and the Q&A doubt-clearing section) — final version, updated when Lesson 1 closed on 4 December 2026.
