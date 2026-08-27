# 3085. Minimum Deletions to Make String K-Special

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string word and an integer k.

We consider word to be k-special if |freq(word[i]) - freq(word[j])| <= k for all indices i
and j in the string.

Here, freq(x) denotes the frequency of the character x in word, and |y| denotes the absolute
value of y.

Return the minimum number of characters you need to delete to make word k-special.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3085
bun fullcheck 3085
```
