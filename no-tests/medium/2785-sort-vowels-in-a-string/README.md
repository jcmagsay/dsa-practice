# 2785. Sort Vowels in a String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sort-vowels-in-a-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a 0-indexed string s, permute s to get a new string t such that:

- All consonants remain in their original places. More formally, if there is an index i
  with 0 <= i < s.length such that s[i] is a consonant, then t[i] = s[i].
- The vowels must be sorted in the nondecreasing order of their ASCII values. More formally,
  for pairs of indices i, j with 0 <= i < j < s.length such that s[i] and s[j] are vowels,
  then t[i] must not have a higher ASCII value than t[j].

Return the resulting string.

The vowels are 'a', 'e', 'i', 'o', and 'u', and they can appear in lowercase or uppercase.
Consonants comprise all letters that are not vowels.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2785
bun fullcheck 2785
```
