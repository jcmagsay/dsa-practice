# 2957. Remove Adjacent Almost-Equal Characters

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/remove-adjacent-almost-equal-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string word.

In one operation, you can pick any index i of word and change word[i] to any lowercase
English letter.

Return the minimum number of operations needed to remove all adjacent almost-equal
characters from word.

Two characters a and b are almost-equal if a == b or a and b are adjacent in the alphabet.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2957
bun fullcheck 2957
```
