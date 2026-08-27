# 3029. Minimum Time to Revert Word to Initial State I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string word and an integer k.

At every second, you must perform the following operations:

- Remove the first k characters of word.
- Add any k characters to the end of word.

Note that you do not necessarily need to add the same characters that you removed.
However, you must perform both operations at every second.

Return the minimum time greater than zero required for word to revert to its initial state.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3029
bun fullcheck 3029
```
