# 2451. Odd String Difference

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/odd-string-difference/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of equal-length strings words. Assume that the length of each
string is n.

Each string words[i] can be converted into a difference integer array difference[i] of
length n - 1 where difference[i][j] = words[i][j+1] - words[i][j] where 0 <= j <= n - 2.
Note that the difference between two letters is the difference between their positions in
the alphabet i.e. the position of 'a' is 0, 'b' is 1, and 'z' is 25.

- For example, for the string "acb", the difference integer array is [2 - 0, 1 - 2] = [2, -1].

All the strings in words have the same difference integer array, except one. You should find
that string.

Return the string in words that has different difference integer array.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2451
bun fullcheck 2451
```
