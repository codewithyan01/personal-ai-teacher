# DSA Lab Eve Sheet — Wed 30 Dec (Programs 6–10, your record)

Revision order tonight: **6 → 7 → 9 → 8 → 10**. Stop after one dry run of each. No new material.

## 6 · BST (closed — just the traps)
- `root = insert(root, key);` — without `root =`, the first node's address is thrown away and root stays **NULL**.
- Search returns **1 = found, 0 = not found**. 0 means search reached NULL: the key was never on its only possible path. (This is the one you reversed — say it once out loud.)
- Traversal = where `printf` sits: top = **preorder**, middle = **inorder** (always sorted), bottom = **postorder**.
- Dry run: insert 50, 30, 70, 20, 40 → inorder 20 30 40 50 70; search 40 (found), search 60 (not found).

## 7 · AVL (your open checks)
- Balance factor = height(left) − height(right); allowed −1, 0, +1. ±2 → rotate.
- **`LL_Rotate` performs a RIGHT rotation** — the name is the disease (left-left heaviness), not the medicine. `RR_Rotate` mirrors it (left rotation).
- **t2** = x's right subtree, saved before `x->right = y` overwrites its slot, then reattached as `y->left = t2`. Forget t2 and that node vanishes; inorder would lose a value.
- Heights update lower node first (y, then x) — x's height depends on y's.
- Record bugs to know for viva: `node *n` (star!), height must update in insert, LL condition is `bf > 1 && key < root->left->data`.
- Dry run: insert 30, 20, 10 → bf(30) = +2, LL case, root becomes 20. Then 10, 20, 30 → RR case, root 20 again.

## 9 · Hashing, linear probing (shortest — bank it)
- Index = `key % 20`. Collision → try `(index+1) % 20`, `(index+2) % 20`, … The `% 20` wrap is the point: without it, a key hashing near 19 walks off the array.
- Drawback: **primary clustering** — long occupied runs slow later inserts/searches.
- Dry run: keys 25, 45, 65 → all hash to 5 → land at 5, 6, 7.

## 8 · Articulation points / routers (hardest — concept first)
- Test: remove the town (and its roads) — can everyone left still reach everyone else? If someone is cut off, it **is** an articulation point.
- Chain A—B—C—D: B and C yes, ends A and D no. Square cycle: none (two ways round). Star: centre O only.
- In your program these are the routers whose failure splits the network.

## 10 · Merkle Tree, Python
- Leaf = SHA-256(transaction). Parent = SHA-256(left hash + right hash). Root = one fingerprint of all transactions.
- Change any transaction → its leaf hash changes → every parent up to the root changes → tampering exposed.
- Odd node count: duplicate the last node to make pairs.
- Why blockchain: verify one transaction with O(log n) hashes, not the whole block.

## Tonight, in order
1. Say the three traps aloud: search 0, LL_Rotate direction, t2's job.
2. One dry run each: BST insert/search, AVL 30-20-10, hashing 25/45/65.
3. Articulation three shapes from memory. Then stop — sleep is part of the lab.
