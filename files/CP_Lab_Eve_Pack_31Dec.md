# Competitive Programming Lab Eve Pack — 31 Dec 2026

List received from Yan's photos: **4a–12b** (1–3 were not in the photos).
Language assumed **C** (9b/11b mention `strlen()` / `strcmp()`).
Every program: full, simple, exam-writable, takes input, prints output.
All 18 compile-tested and run with the sample input shown.

## Tonight's order (secure marks first)

1. **All the b's first** — 4b, 7b, 8b, 9b, 10b, 11b, 12b, 6b. Short, almost free marks.
2. **Two-pointer family** — 4a Move Zeroes, 6a Sort Colors, 8a Merge Sorted Array, 12a Merge Two Sorted Lists. Same idea four times: one pointer writes, other(s) read.
3. **Scan family** — 5a Max Consecutive Ones, 5b Average Salary, 7a Pivot Index.
4. **Stack family** — 9a Valid Parentheses, 10a Backspace Compare.
5. **Simulation** — 11a Time Needed to Buy Tickets (hardest to explain; do last).

Pattern to notice: every `a` is a LeetCode problem, every `b` is a basic. If the lab lets you choose a or b, the b is the safe pick; the a is where the extra marks/viva credit sit.

---

## 4a) Move Zeroes
Idea: `pos` = next slot for a non-zero. Copy non-zeroes forward, fill the rest with 0. Order of non-zeroes stays.
Sample input: `5` then `0 1 0 3 12` → Output: `1 3 12 0 0`

```c
#include <stdio.h>
int main() {
    int n, a[100], pos = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++)
        if (a[i] != 0) a[pos++] = a[i];
    while (pos < n) a[pos++] = 0;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
```

## 4b) Largest Element in an Array
Idea: assume first is largest, replace whenever a bigger one appears.
Sample input: `5` then `3 9 1 7 4` → Output: `Largest = 9`

```c
#include <stdio.h>
int main() {
    int n, a[100], max;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    max = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > max) max = a[i];
    printf("Largest = %d", max);
    return 0;
}
```

## 5a) Maximum Consecutive Ones
Idea: `count` = current run of 1s, `best` = longest run seen. A 0 resets count.
Sample input: `6` then `1 1 0 1 1 1` → Output: `3`

```c
#include <stdio.h>
int main() {
    int n, a[100], count = 0, best = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) {
        if (a[i] == 1) {
            count++;
            if (count > best) best = count;
        } else count = 0;
    }
    printf("%d", best);
    return 0;
}
```

## 5b) Average Salary Excluding Minimum and Maximum
Idea: sum everything, subtract one min and one max, divide by `n - 2`.
Sample input: `4` then `4000 3000 1000 2000` → Output: `2500.00`

```c
#include <stdio.h>
int main() {
    int n;
    double a[100], sum = 0, min, max;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%lf", &a[i]);
    min = max = a[0];
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] < min) min = a[i];
        if (a[i] > max) max = a[i];
    }
    printf("%.2lf", (sum - min - max) / (n - 2));
    return 0;
}
```

## 6a) Sort Colors
Idea (counting): count 0s, 1s, 2s, then rewrite the array in that order. No comparisons needed.
Sample input: `6` then `2 0 2 1 1 0` → Output: `0 0 1 1 2 2`

```c
#include <stdio.h>
int main() {
    int n, a[100], c0 = 0, c1 = 0, c2 = 0, k = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) {
        if (a[i] == 0) c0++;
        else if (a[i] == 1) c1++;
        else c2++;
    }
    while (c0--) a[k++] = 0;
    while (c1--) a[k++] = 1;
    while (c2--) a[k++] = 2;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
```

## 6b) Plus One
Idea: walk from the last digit. Not 9 → add 1 and stop. 9 → becomes 0, carry left. All 9s → print a leading 1.
Sample input: `3` then `1 2 9` → Output: `1 3 0`

```c
#include <stdio.h>
int main() {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = n - 1; i >= 0; i--) {
        if (a[i] < 9) { a[i]++; goto print; }
        a[i] = 0;
    }
    printf("1 ");
    print:
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
```

## 7a) Find Pivot Index
Idea: pivot = left sum equals right sum. Keep total; right = total − left − a[i]. Check before adding a[i] to left.
Sample input: `6` then `1 7 3 6 5 6` → Output: `3`

```c
#include <stdio.h>
int main() {
    int n, a[100], total = 0, left = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); total += a[i]; }
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) { printf("%d", i); return 0; }
        left += a[i];
    }
    printf("-1");
    return 0;
}
```

## 7b) Smallest Element in an Array
Same as 4b with `<`.
Sample input: `5` then `3 9 1 7 4` → Output: `Smallest = 1`

```c
#include <stdio.h>
int main() {
    int n, a[100], min;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    min = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] < min) min = a[i];
    printf("Smallest = %d", min);
    return 0;
}
```

## 8a) Merge Sorted Array
Idea: i reads array 1, j reads array 2, k writes. Always take the smaller front element; copy the leftover tail.
Sample input: `3` then `1 3 5`, then `3` then `2 4 6` → Output: `1 2 3 4 5 6`

```c
#include <stdio.h>
int main() {
    int n, m, a[100], b[100], c[200], i = 0, j = 0, k = 0;
    scanf("%d", &n);
    for (int x = 0; x < n; x++) scanf("%d", &a[x]);
    scanf("%d", &m);
    for (int x = 0; x < m; x++) scanf("%d", &b[x]);
    while (i < n && j < m)
        c[k++] = (a[i] < b[j]) ? a[i++] : b[j++];
    while (i < n) c[k++] = a[i++];
    while (j < m) c[k++] = b[j++];
    for (int x = 0; x < k; x++) printf("%d ", c[x]);
    return 0;
}
```

## 8b) Reverse an Array
Idea: swap a[i] with a[n−1−i], only up to the middle.
Sample input: `5` then `1 2 3 4 5` → Output: `5 4 3 2 1`

```c
#include <stdio.h>
int main() {
    int n, a[100], temp;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n / 2; i++) {
        temp = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = temp;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
```

## 9a) Valid Parentheses
Idea: stack. Opening bracket → push. Closing bracket → top must be its matching opening, else invalid. Empty stack at the end = valid.
Sample input: `()[]{}` → Output: `Valid`

```c
#include <stdio.h>
#include <string.h>
int main() {
    char s[100], stack[100];
    int top = -1, ok = 1;
    scanf("%s", s);
    for (int i = 0; s[i] != '\0'; i++) {
        char ch = s[i];
        if (ch == '(' || ch == '[' || ch == '{') stack[++top] = ch;
        else {
            if (top < 0) { ok = 0; break; }
            char t = stack[top--];
            if ((ch == ')' && t != '(') ||
                (ch == ']' && t != '[') ||
                (ch == '}' && t != '{')) { ok = 0; break; }
        }
    }
    if (top != -1) ok = 0;
    printf(ok ? "Valid" : "Invalid");
    return 0;
}
```

## 9b) Length of a String Without strlen()
Idea: count characters until `'\0'` (the end marker every C string carries).
Sample input: `hello` → Output: `Length = 5`

```c
#include <stdio.h>
int main() {
    char s[100];
    int len = 0;
    scanf("%s", s);
    while (s[len] != '\0') len++;
    printf("Length = %d", len);
    return 0;
}
```

## 10a) Backspace String Compare
Idea: build each final string with a stack — normal char pushes, `#` pops (backspace). Then compare the two results.
Sample input: `ab#c` then `ad#c` → Output: `Equal`

```c
#include <stdio.h>
#include <string.h>
void build(char *s, char *out) {
    int top = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == '#') { if (top > 0) top--; }
        else out[top++] = s[i];
    }
    out[top] = '\0';
}
int main() {
    char s[100], t[100], a[100], b[100];
    scanf("%s", s);
    scanf("%s", t);
    build(s, a);
    build(t, b);
    printf(strcmp(a, b) == 0 ? "Equal" : "Not Equal");
    return 0;
}
```

## 10b) Factorial Using a Function
Idea: fact(n) = 1×2×…×n. `long long` because factorial grows fast (13! already overflows int).
Sample input: `5` → Output: `120`

```c
#include <stdio.h>
long long factorial(int n) {
    long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}
int main() {
    int n;
    scanf("%d", &n);
    printf("%lld", factorial(n));
    return 0;
}
```

## 11a) Time Needed to Buy Tickets
Idea: simulate the queue in rounds. Each person still needing tickets takes 1 second per round; stop the moment person k buys their last ticket.
Sample input: `3` then `2 3 2`, then k = `2` → Output: `6`

```c
#include <stdio.h>
int main() {
    int n, k, a[100], time = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &k);
    while (a[k] > 0) {
        for (int i = 0; i < n; i++) {
            if (a[i] > 0) {
                a[i]--;
                time++;
                if (i == k && a[k] == 0) { printf("%d", time); return 0; }
            }
        }
    }
    return 0;
}
```

## 11b) Compare Two Strings Without strcmp()
Idea: walk both together; first mismatch decides. If one ends first, it is smaller. Both end together = equal.
Sample input: `apple` then `apply` → Output: `First string is smaller`

```c
#include <stdio.h>
int main() {
    char a[100], b[100];
    int i = 0;
    scanf("%s", a);
    scanf("%s", b);
    while (a[i] != '\0' && b[i] != '\0' && a[i] == b[i]) i++;
    if (a[i] == b[i]) printf("Strings are equal");
    else if (a[i] < b[i]) printf("First string is smaller");
    else printf("First string is greater");
    return 0;
}
```

## 12a) Merge Two Sorted Lists (linked list)
Idea: same as 8a, but with nodes. A dummy head node avoids special-casing the first node; `tail` always points at the last node of the merged list.
Sample input: `3` then `1 3 5`, then `3` then `2 4 6` → Output: `1 2 3 4 5 6`

```c
#include <stdio.h>
#include <stdlib.h>
struct Node { int data; struct Node *next; };
struct Node* create(int n) {
    struct Node *head = NULL, *tail = NULL;
    for (int i = 0; i < n; i++) {
        struct Node *node = malloc(sizeof(struct Node));
        scanf("%d", &node->data);
        node->next = NULL;
        if (!head) head = tail = node;
        else { tail->next = node; tail = node; }
    }
    return head;
}
int main() {
    int n, m;
    scanf("%d", &n);
    struct Node *a = create(n);
    scanf("%d", &m);
    struct Node *b = create(m);
    struct Node dummy, *tail = &dummy;
    dummy.next = NULL;
    while (a && b) {
        if (a->data < b->data) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    for (struct Node *p = dummy.next; p; p = p->next)
        printf("%d ", p->data);
    return 0;
}
```

## 12b) Check Whether a String Is a Palindrome
Idea: two pointers from both ends moving inward; any mismatch = not palindrome.
Sample input: `madam` → Output: `Palindrome`

```c
#include <stdio.h>
#include <string.h>
int main() {
    char s[100];
    int i = 0, j, ok = 1;
    scanf("%s", s);
    j = strlen(s) - 1;
    while (i < j) {
        if (s[i] != s[j]) { ok = 0; break; }
        i++; j--;
    }
    printf(ok ? "Palindrome" : "Not Palindrome");
    return 0;
}
```

---

## Viva one-liners (the traps)

- **4a:** In-place, O(n), non-zero order preserved.
- **5b:** Exclude only ONE min and ONE max, even if duplicates exist.
- **6a:** Counting works because values are only 0/1/2. (Dutch National Flag is the one-pass version if asked.)
- **6b:** Worst case all 9s — answer gains a digit.
- **7a:** Pivot element itself is not counted in either side.
- **9a:** `([)]` is invalid even though counts match — order matters, that is why a stack.
- **10a:** `#` on an empty string does nothing.
- **10b:** 0! = 1. Negative input is invalid.
- **11a:** People who finished buying leave the queue — they add no more seconds.
- **11b:** Comparison is by ASCII value, character by character.
- **12a:** No new nodes are created in merging — existing nodes are relinked.
- **12b:** Case-sensitive as written (`Madam` fails) unless you convert case first.

## 3 quick checks (answer in chat, either place)

1. 4a with `0 0 5`: what does `pos` end at after the first loop, and what prints?
2. 9a with `([)]`: at which character does it fail, and why?
3. 7a with `2 1 -1`: is there a pivot? Which index, or why not?
