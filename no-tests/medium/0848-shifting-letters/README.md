# 848. Shifting Letters

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/shifting-letters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s of lowercase English letters and an integer array shifts of the
same length.

Call the shift() of a letter, the next letter in the alphabet, (wrapping around so that
'z' becomes 'a').

For example, shift('a') = 'b', shift('t') = 'u', and shift('z') = 'a'.

Now for each shifts[i] = x, we want to shift the first i + 1 letters of s, x times.

Return the final string after all such shifts to s are applied.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 848
bun fullcheck 848
```
