# 1880. Check if Word Equals Summation of Two Words

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The letter value of a letter is its position in the alphabet starting from
0 (i.e. 'a' -> 0, 'b' -> 1, 'c' -> 2, etc.).

The numerical value of some string of lowercase English letters s is the
concatenation of the letter values of each letter in s, which is then
converted into an integer.

For example, if s = "acb", we concatenate each letter's letter value,
resulting in "021". After converting it, we get 21.

You are given three strings firstWord, secondWord, and targetWord, each
consisting of lowercase English letters 'a' through 'j' inclusive.

Return true if the summation of the numerical values of firstWord and
secondWord equals the numerical value of targetWord, or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1880
bun fullcheck 1880
```
