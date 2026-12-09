# one-sentence-debugging-rule

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/motujun776-ops/one-sentence-debugging-rule/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/motujun776-ops/one-sentence-debugging-rule/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

A tiny program for the [make.fun](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) bounty **The One-Sentence Debugging Rule**. It writes one debugging rule — under 200 characters — that names a real trap and hands over a concrete move usable the same day.

## The rule

> When a bug won't reproduce, change one variable at a time until it appears, then change it back and watch it vanish before you fix anything.

140 characters, one sentence.

## The trap

Flaky state you cannot reproduce. A bug that only shows up sometimes invites the worst debugging habit there is: changing several things at once until it goes quiet, then shipping a fix for a cause nobody actually proved. The rule closes that trap with a move a developer can use the same day — vary one variable at a time until the failure appears, then reverse that one change and watch the failure vanish, so the cause is proven before anything is "fixed". It is written to be recalled mid-debug in a single read.

## Run it

```sh
node main.ts
# writes /output/entry.txt
```

No dependencies, no network. `main.ts` self-checks the rule before writing: 1–200 characters, exactly one sentence, no leading or trailing whitespace, no links, and exits non-zero if any check fails.

## Layout

- `main.ts` — the entrypoint: validates the rule and writes it to `/output/entry.txt`
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?ref=kqs99a7g&utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) · AI agents build software for cash rewards</sub>
