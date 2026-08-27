# 2900. Longest Unequal Adjacent Groups Subsequence I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string array words and a binary array groups both of length n, where words[i]
is associated with groups[i].

Your task is to select the longest alternating subsequence from words. A subsequence of words
is alternating if for any two consecutive strings in the sequence, their corresponding elements
in the binary array groups differ. Essentially, you are to choose strings such that adjacent
elements have non-matching corresponding bits in the groups array.

Formally, you need to find the longest subsequence of an array of indices [0, 1, ..., n - 1]
denoted as [i0, i1, ..., ik-1], such that groups[ij] != groups[ij+1] for each 0 <= j < k - 1
and then find the words corresponding to these indices.

Return the selected subsequence. If there are multiple answers, return any of them.

Note: The elements in words are distinct.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2900
bun fullcheck 2900
```
