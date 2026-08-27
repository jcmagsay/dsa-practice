# 833. Find And Replace in String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-and-replace-in-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string s that you must perform k replacement operations on.
The replacement operations are given as three 0-indexed parallel arrays, indices, sources,
and targets, all of length k.

To complete the ith replacement operation:

1. Check if the substring sources[i] occurs at index indices[i] in the original string s.
2. If it does not occur, do nothing.
3. Otherwise if it does occur, replace that substring with targets[i].

For example, if s = "abcd", indices[i] = 0, sources[i] = "ab", and targets[i] = "eee", then
the result of this replacement will be "eeecd".

All replacement operations must occur simultaneously, meaning the replacement operations should
not affect the indexing of each other. The testcases will be generated such that the replacements
will not overlap.

- For example, a testcase with s = "abc", indices = [0, 1], and sources = ["ab","bc"] will not be
  generated because the "ab" and "bc" replacements overlap.

Return the resulting string after performing all replacement operations on s.

A substring is a contiguous sequence of characters in a string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 833
bun fullcheck 833
```
