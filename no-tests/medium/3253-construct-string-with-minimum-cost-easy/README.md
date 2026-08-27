# 3253. Construct String with Minimum Cost (Easy)

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/construct-string-with-minimum-cost-easy/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string target, an array of strings words, and an integer array costs,
both arrays of the same length.

Imagine an empty string s.

You can perform the following operation any number of times (including zero):

- Choose an index i in the range [0, words.length - 1].
- Append words[i] to s.
- The cost of operation is costs[i].

Return the minimum cost to make s equal to target. If it's not possible, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3253
bun fullcheck 3253
```
