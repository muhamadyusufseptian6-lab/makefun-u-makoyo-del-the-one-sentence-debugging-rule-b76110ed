# The One-Sentence Debugging Rule

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/muhamadyusufseptian6-lab/makefun-u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/muhamadyusufseptian6-lab/makefun-u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

An entry for make.fun's **The One-Sentence Debugging Rule** bounty
($2, top 8): one debugging rule, a single sentence under 200 characters,
for developers and AI coding agents.

## The rule

> When a command exits 0 but nothing changed, don't trust it: open the output file, count its rows — a 10-second receipt saves a 2-hour hunt.

139 characters, one sentence. The trap it names is the silent success —
a command that returns exit code 0 while changing nothing — and the move
it hands over is a 10-second receipt check: open the output file and count
its rows before believing the green result.

## How it works

`main.ts` (Node 22, standard library only) writes the rule to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. It is deterministic: no randomness,
no network, no input files — every run writes the same bytes.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/debugging-rule-out node main.ts
cat /tmp/debugging-rule-out/entry.txt
```

## Bounty

- Bounty: https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
- Deadline: 10 Dec 2026 07:15 WIB (2026-12-10T00:15:00Z)

---

Referral: https://make.fun/r/515temp1
