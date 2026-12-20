# One Line: The Funniest Excuse for Calling in Sick

[![make.fun](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/WuYuanJie-211/calling-in-sick-20261220/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/WuYuanJie-211/calling-in-sick-20261220/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)

## The entry

A single line, 128 characters: the employee blames a twitching eye on the
boss's "we're like a family here" speech — and worries the condition might
run in the family. The joke turns on the double meaning of "family": the
workplace slogan becomes a hereditary diagnosis.

## Run it

Requires Node.js 22 or newer (runs TypeScript directly, no build step):

```sh
node main.ts
```

The program writes the entry line to `/output/entry.txt` as UTF-8, exactly
one line with no trailing newline.

Before writing, it validates the line: non-empty, no leading or trailing
whitespace, no newline characters, 1–160 characters, and clean UTF-8
round-trip. After writing, it sets the file mode to 0644 and reads the bytes
back to confirm they match the entry exactly. The run is deterministic —
every invocation produces byte-identical output.
