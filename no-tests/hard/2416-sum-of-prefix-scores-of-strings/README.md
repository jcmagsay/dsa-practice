# 2416. Sum of Prefix Scores of Strings

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-prefix-scores-of-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array words of size n consisting of non-empty strings.

We define the score of a string term as the number of strings words[i] such that term is
a prefix of words[i].

- For example, if words = ["a", "ab", "abc", "cab"], then the score of "ab" is 2, since
  "ab" is a prefix of both "ab" and "abc".

Return an array answer of size n where answer[i] is the sum of scores of every non-empty
prefix of words[i].

Note that a string is considered as a prefix of itself.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2416
bun fullcheck 2416
```
