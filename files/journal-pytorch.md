# PyTorch — Learning Journal

## Lesson 1
- Concept 1 — Tensors and shape: CLOSED (27 Nov 2026).
- Concept 2 — Elementwise vs matrix multiplication; attention scores = Q @ Kᵀ: CLOSED (29 Nov 2026).
- Concept 3 — Autograd (weight = knob, loss = wrongness, gradient = slope, autograd = automatic gradients): CLOSED (2 Dec 2026, from-zero restart).
- Concept 4 — The training loop (zero_grad → predict → loss → backward → step): CLOSED (night of 3–4 Dec 2026, in WhatsApp — chain-rule gradient, update rule, overshooting, .grad accumulation all answered).
- Concept 5 — nn.Module (packaging the knobs): IN PROGRESS (started 3–4 Dec 2026, WhatsApp). Owned so far: nn.Linear as out = x @ W + b (W a matrix of knobs, b the bias lift, x the input); batch = examples fed together ([5, 4] = 5 examples × 4 numbers); shape rule (batch rides through, features shrink: [5, 4] → [5, 2]); optimizer.step() turns ALL knobs because the optimizer holds model.parameters(). Open: final micro-check on model(x) running forward — `model = MyModel()` runs __init__ (builds the kitchen), `model(x)` runs forward (follows the recipe); taught with PyTorch's official "Build the Neural Network" tutorial as reference, answer pending.
- When Concept 5 closes, Lesson 1 is COMPLETE and the reference PDF gets its final update, including the Q&A doubt-clearing section (directive #43).

Reference: PyTorch Lesson 1 Reference PDF (6 pages, Concepts 1–4, with diagrams) — final update on Lesson 1 completion.
