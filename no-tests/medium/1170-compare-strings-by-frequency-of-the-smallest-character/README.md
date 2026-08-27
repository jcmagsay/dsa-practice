# 1170. Compare Strings by Frequency of the Smallest Character

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Let the function f(s) be the frequency of the lexicographically smallest character in a non-empty
string s. For example, if s = "dcce" then f(s) = 2 because the lexicographically smallest
character is 'c', which has a frequency of 2.

You are given an array of strings words and another array of query strings queries. For each
query queries[i], count the number of words in words such that f(queries[i]) < f(W) for each
W in words.

Return an integer array answer, where each answer[i] is the answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1170
bun fullcheck 1170
```
