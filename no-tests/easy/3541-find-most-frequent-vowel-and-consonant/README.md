# 3541. Find Most Frequent Vowel and Consonant

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s consisting of lowercase English letters ('a' to 'z').

Your task is to:

- Find the vowel (one of 'a', 'e', 'i', 'o', or 'u') with the maximum frequency.
- Find the consonant (all other letters excluding vowels) with the maximum frequency.

Return the sum of the two frequencies.

Note: If multiple vowels or consonants have the same maximum frequency, you may choose
any one of them. If there are no vowels or no consonants in the string, consider their
frequency as 0.

The frequency of a letter x is the number of times it occurs in the string.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3541
bun fullcheck 3541
```
