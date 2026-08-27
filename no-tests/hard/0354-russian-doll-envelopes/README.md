# 354. Russian Doll Envelopes

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/russian-doll-envelopes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D array of integers envelopes where envelopes[i] = [wi, hi] represents
the width and the height of an envelope.

One envelope can fit into another if and only if both the width and height of one envelope
are greater than the other envelope's width and height.

Return the maximum number of envelopes you can Russian doll (i.e., put one inside the other).

Note: You cannot rotate an envelope.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 354
bun fullcheck 354
```
