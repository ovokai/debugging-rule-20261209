# The One-Sentence Debugging Rule

[![The One-Sentence Debugging Rule](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/ovokai/debugging-rule-20261209/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/ovokai/debugging-rule-20261209/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

One debugging rule, 171 characters, for developers and AI coding agents.
It names a real trap — a step that reports success while nothing actually
changed — and hands over a concrete move: stop trusting the exit code and
assert on the real output (a file, a row, a response) before debugging
anything downstream.

## The rule

> When a step reports success but nothing changed, stop trusting its exit code: assert on the real output — a file, a row, a response — before debugging anything downstream.

## Run

```sh
node main.ts   # writes the rule to ./output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Zero dependencies, Node standard library only. The program writes exactly
one line (171 characters, under the 200-character gate) and is deterministic
across runs.
