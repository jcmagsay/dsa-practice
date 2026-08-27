# 1209. Remove All Adjacent Duplicates in String II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s and an integer k, a k duplicate removal consists of choosing k
adjacent and equal letters from s and removing them, causing the left and the right side
of the deleted substring to concatenate together.

We repeatedly make k duplicate removals on s until we no longer can.

Return the final string after all such duplicate removals have been made. It is guaranteed
that the answer is unique.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1209
bun fullcheck 1209
```
