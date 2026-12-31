# DDCO Lab Eve Sheet — Fri 1 Jan 2027 (Logisim)

Built 31 Dec afternoon from your known scope: Logisim experiments 1–12
(exp 12 = 4×8 register file, gate level; a 4-bit ALU guide is in the same
folder). Individual experiment titles were never extracted, so this covers
the standard experiment set in build order. If your record titles differ,
send me a photo and I redo it record-exact, like DSA/Java.

## 0. Logisim in 5 minutes (you have never used it)

- **Left panel = parts library.** Wiring (Pin, Probe, Clock), Gates
  (AND/OR/NOT/NAND/NOR/XOR), Plexers (Mux, Demux, Decoder, Encoder),
  Arithmetic (Adder, Subtractor, Comparator), Memory (D/JK/SR/T Flip-Flop,
  Register, RAM), Input/Output (Button, LED, Hex Digit Display).
- **Pin** = input or output terminal. Select a pin, bottom-left properties:
  set **Output? Yes** to make it an output. Multi-bit: set **Data Bits**.
- **Poke tool** (hand icon) = click an input pin to flip 0↔1 and test.
  Edit tool (arrow) = place/move parts and draw wires.
- **Wires:** click a terminal, drag. Blue wire = unknown/floating (not
  connected properly). Red = error (two outputs fighting). Green shades =
  0 dark, 1 bright. **Blue or red anywhere = fix before showing output.**
- **Clock:** Simulate → Ticking Enabled, then set tick frequency. Sequential
  circuits only change state on a clock edge — poke the clock pin manually
  if ticking confuses you.
- **Subcircuit:** build once (e.g. full adder), then Project → Add Circuit,
  and reuse it as a block. This is how ALU/register file stay manageable.
- **Analyze Circuit** (Window menu): generates the truth table / boolean
  expression from your circuit — your self-check before calling the examiner.

## 1. Logic gates + truth tables (foundation experiment)

AND: 1 only if all 1. OR: 1 if any 1. NOT: flips. NAND = AND then NOT
(0 only if all 1). NOR = OR then NOT (1 only if all 0). XOR: 1 if inputs
differ (odd number of 1s). XNOR: 1 if inputs same.
Viva line: "NAND and NOR are universal gates — any circuit can be built
from only NANDs or only NORs."

## 2. Half adder / Full adder

- Half adder: Sum = A XOR B, Carry = A AND B.
- Full adder: Sum = A XOR B XOR Cin, Carry = (A AND B) OR (Cin AND (A XOR B)).
- 4-bit ripple adder = 4 full adders chained, carry-out of one feeds carry-in
  of next. Viva: "ripple" because carry propagates stage to stage = delay.
- Adder-subtractor: XOR each B bit with control M, Cin = M. M=0 add, M=1
  subtract (2's complement). This is the heart of the ALU.

## 3. Multiplexer / Demultiplexer

- Mux = data selector: 2^n inputs, n select lines, 1 output. 4:1 mux:
  S1S0 = 00→I0, 01→I1, 10→I2, 11→I3. Built from AND gates (one per input,
  enabled by select decode) feeding an OR.
- Demux = reverse: 1 input routed to one of 2^n outputs by select lines.
- Viva: "A mux can implement any boolean function — put truth-table outputs
  on the data inputs, variables on select lines."

## 4. Decoder / Encoder

- Decoder: n inputs → 2^n outputs, exactly one output 1 (minterm generator).
  2-to-4: outputs = A'B', A'B, AB', AB. Enable pin gates all outputs.
- Encoder: reverse, 2^n inputs → n outputs (binary code of the active input).
  Priority encoder: highest-numbered active input wins.
- Viva: decoder + OR gates = any sum-of-products function.

## 5. Code converters / comparators (if in your set)

- BCD to Excess-3: add 0011. Gray code: G = B XOR (B shifted right).
- Magnitude comparator: compare from MSB; A>B, A=B, A<B outputs.
  1-bit: A>B = A·B', A=B = XNOR, A<B = A'·B.

## 6. Flip-flops (sequential — clock enters here)

- **SR:** S=1 set Q=1, R=1 reset Q=0, S=R=0 hold, S=R=1 invalid.
- **JK:** like SR but J=K=1 toggles. No invalid state — that's its point.
- **D:** Q follows D on clock edge. The memory element; registers are D FFs.
- **T:** T=1 toggles, T=0 holds. Counters are T/JK FFs toggling.
- In Logisim: Memory library, wire Clock to the triangle pin, poke inputs,
  then tick clock and watch Q. Q' is the inverted output.
- Viva: "Combinational output depends only on present inputs; sequential
  also on past state — it has memory."

## 7. Counters and registers

- **Ripple (asynchronous) counter:** each FF clocked by previous Q (or Q'
  for down-count). Simple, but delays add up.
- **Synchronous counter:** all FFs share one clock; J/K inputs decide toggling.
  Faster, more gates.
- **Shift register:** D FFs chained Q→next D; serial in, parallel out (SIPO)
  etc. 4-bit register = 4 D FFs + common clock (+ enable/clear).
- Mod-n counter: reset when count reaches n (e.g. mod-10 decade counter
  resets at 1010 via NAND into clear).

## 8. 4-bit ALU (guide exists in your folder)

One block that does arithmetic + logic, selected by opcode lines:
typical ops — ADD, SUB (adder-subtractor), AND, OR, XOR, NOT, increment.
Structure: 4-bit adder-subtractor + logic gates per bit → mux per bit
selects which result reaches output, opcode drives mux selects.
Flags: Carry out, Zero (NOR of all result bits), Overflow, Sign (MSB).
Viva: "The ALU is combinational; the opcode is just mux select lines."

## 9. 4×8 register file (exp 12, gate level)

4 registers, 8 bits each. Write: 2-bit write address → decoder enables one
register, write-enable + clock stores data in. Read: 2-bit read address →
mux selects which register's 8 bits go to output.
Parts: 4× 8-bit registers (D FFs), 2-to-4 decoder (write select),
8× 4:1 muxes or one wide mux (read select).
Viva: "Decoder picks where data goes in; mux picks where data comes out —
same pattern as RAM."

## Tonight's order (after Java lab + OS 4:59 PM deadline)

1. Gates + half/full adder in Logisim — learn poke/wiring here (30 min).
2. Mux + decoder builds (20 min).
3. D and JK flip-flop, tick the clock, watch Q (20 min).
4. Counter + shift register (20 min).
5. Read ALU + register file structure above; build only if time (30 min).
6. Sleep. Tomorrow is two labs, not one.

## Checks (answer me in chat, one line each)

1. Full adder: A=1, B=1, Cin=1 → Sum? Carry?
2. 4:1 mux, S1S0=10 → which input reaches output?
3. JK flip-flop, J=K=1, clock ticks → Q does what?
4. In the register file, which part selects the register for writing —
   decoder or mux?
