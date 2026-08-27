# 2042. Check if Numbers Are Ascending in a Sentence

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A sentence is a list of tokens separated by a single space with no leading or trailing spaces.
Every token is either a positive number consisting of digits 0-9 with no leading zeros, or a
word consisting of lowercase English letters.

- For example, "a puppy has 2 eyes 4 legs" is a sentence with seven tokens: "2" and "4" are
  numbers and the other tokens such as "puppy" are words.

Given a string s representing a sentence, you need to check if all the numbers in s are strictly
increasing from left to right (i.e., other than the last number, each number is strictly smaller
than the number on its right in s).

Return true if so, or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2042
bun fullcheck 2042
```
