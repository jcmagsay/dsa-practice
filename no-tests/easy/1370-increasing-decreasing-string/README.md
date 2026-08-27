# 1370. Increasing Decreasing String

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/increasing-decreasing-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s. Reorder the string using the following algorithm:

1. Remove the smallest character from s and append it to the result.
2. Remove the smallest character from s that is greater than the last appended character,
   and append it to the result.
3. Repeat step 2 until no more characters can be removed.
4. Remove the largest character from s and append it to the result.
5. Remove the largest character from s that is smaller than the last appended character,
   and append it to the result.
6. Repeat step 5 until no more characters can be removed.
7. Repeat steps 1 through 6 until all characters from s have been removed.

If the smallest or largest character appears more than once, you may choose any occurrence to
append to the result.

Return the resulting string after reordering s using this algorithm.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1370
bun fullcheck 1370
```
