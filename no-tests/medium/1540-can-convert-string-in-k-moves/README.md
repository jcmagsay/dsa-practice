# 1540. Can Convert String in K Moves

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/can-convert-string-in-k-moves/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two strings s and t, your goal is to convert s into t in k moves or less.

During the ith (1 <= i <= k) move you can:

- Choose any index j (1-indexed) from s, such that 1 <= j <= s.length and j has not been chosen
  in any previous move, and shift the character at that index i times.
- Do nothing.

Shifting a character means replacing it by the next letter in the alphabet (wrapping around so
that 'z' becomes 'a'). Shifting a character by i means applying the shift operations i times.

Remember that any index j can be picked at most once.

Return true if it's possible to convert s into t in no more than k moves, otherwise return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1540
bun fullcheck 1540
```
