# 2273. Find Resultant Array After Removing Anagrams

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string array words, where words[i] consists of lowercase
English letters.

In one operation, select any index i such that 0 < i < words.length and words[i - 1] and
words[i] are anagrams, and delete words[i] from words. Keep performing this operation as
long as you can select an index that satisfies the conditions.

Return words after performing all operations. It can be shown that selecting the indices
for each operation in any arbitrary order will lead to the same result.

An Anagram is a word or phrase formed by rearranging the letters of a different word or
phrase using all the original letters exactly once. For example, "dacb" is an anagram of
"abdc".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2273
bun fullcheck 2273
```
