# Java OOPs Lab — Eve Sheet (for Thu 31 Dec)

Yan — rest this afternoon. Tonight is not "learn 18 programs." It is
**5 patterns**, in this order. Full compiled code for all 18 is already in
`Java_OOPs_Programs5_Onwards.md` — tonight we drill from that, line by line.

## Tonight's order (easiest marks first)

1. **Exception Handling (2 programs)** — you just presented this topic.
   Start where you are already strongest.
2. **Abstract Class (3)** — Employee, Vehicle, Shape painting cost.
3. **Interface (4)** — DeliveryService, Playable, Taxable, Payment.
4. **Swing (5)** — one skeleton, five skins. Learn the skeleton once.
5. **Multithreading (4)** — last, and only the pattern + viva if time is short.

## The 5 patterns

### 1. Exception
Custom exception `extends Exception`, constructor passes message to `super(msg)`.
`throw new X(...)` raises it · `throws X` on the method declares it ·
`try { ... } catch (X e) { System.out.println(e.getMessage()); }` handles it.
- Banking: check balance/amount inside the method, throw if invalid.
- InvalidAge: age < 18 checked inside the method; caller handles the failure.

### 2. Abstract class
`abstract class` = cannot create its object directly. Abstract method has
no body; every subclass **must** implement it, or the subclass stays abstract.
- Employee: subclasses implement the abstract salary/detail method.
- Vehicle: mileage = distance / fuel; each subclass gives its own `startEngine()`.
- Shape: painting cost = area × cost per sq unit; `area()` differs per shape.

### 3. Interface
Methods are implicitly `public abstract` → your implementing method **must**
be `public` (forgetting this is the classic compile error).
Variables are implicitly `public static final` → constants, shared by all.
One interface reference can point to any implementing class — the object
decides which code runs. That sentence is the viva answer for all 4.

### 4. Swing — one skeleton
```java
class X extends JFrame {
    // declare components as fields
    X() {
        setTitle("..."); setSize(350, 200);
        setLayout(new FlowLayout());
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // create components, add(...) each one
        button.addActionListener(e -> { /* read, compute, show */ });
        setVisible(true);   // last
    }
    public static void main(String[] args) { new X(); }
}
```
Inside the listener, only 3 moves ever happen:
- **Read:** `textField.getText()` gives a `String` → `Integer.parseInt(...)`
  or `Double.parseDouble(...)` before any maths.
- **Compute:** counter++ / total += price if `checkBox.isSelected()` /
  F = C × 9/5 + 32.
- **Show:** `label.setText(...)` or `JOptionPane.showMessageDialog(this, ...)`;
  Yes/No question = `showConfirmDialog`, its returned `int` says which button.
Counter must be an **instance variable** (field), so both buttons share it.

### 5. Multithreading
Shared object + `synchronized` = only one thread inside at a time.
`wait()` / `notifyAll()` must be called inside a `synchronized` block on
that same shared object — generator produces, processors consume exactly
that value, then generator makes the next.
- Ticket booking viva: `synchronized` on `bookTicket()` means the single
  ticket cannot be sold twice.
- Square/cube, even/odd, temperature: same shared-value pattern, different maths.

## Traps that cost marks
- Interface implementation method not `public` → compile error.
- Trying `new` on an abstract class or interface → compile error.
- Maths on `getText()` without `parseInt` / `parseDouble`.
- `wait()`/`notifyAll()` outside `synchronized` → runtime exception.
- Swing: forgetting `setVisible(true)`, or putting it before `add(...)`.
- Class name ≠ file name for a `public` class.

## One 2-minute check before tonight
OS presentation window ends tomorrow (31 Dec) and the OS assignment is due
then too. If your team has already presented, confirm the lead uploaded the
PPT PDF + notes — that upload is worth the marks, not an afterthought.
If you have not presented yet, tomorrow is presentation + Java lab: tell me
and we plan the morning around both.

*Prepared 30 Dec 2026 from your 18 compiled programs (verified 27 Dec).
DSA today: 28/50. Tomorrow we walk in with patterns, not panic.*
