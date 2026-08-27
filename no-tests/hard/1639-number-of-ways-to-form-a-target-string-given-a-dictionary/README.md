# 1639. Number of Ways to Form a Target String Given a Dictionary

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a list of strings of the same length words and a string target.

Your task is to form target using the given words under the following rules:

- target should be formed from left to right.
- To form the ith character (0-indexed) of target, you can choose the kth character of the jth
  string in words if target[i] = words[j][k].
- Once you use the kth character of the jth string of words, you can no longer use the xth
  character of any string in words where x <= k. In other words, all characters to the left of
  or at index k become unusuable for every string.
- Repeat the process until you form the string target.

Notice that you can use multiple characters from the same string in words provided the
conditions above are met.

Return the number of ways to form target from words. Since the answer may be too large, return
it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1639
bun fullcheck 1639
```
