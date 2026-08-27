# 3304. Find the K-th Character in String Game I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob are playing a game. Initially, Alice has a string word = "a".

You are given a positive integer k.

Now Bob will ask Alice to perform the following operation forever:

- Generate a new string by changing each character in word to its next character in the
  English alphabet, and append it to the original word.

For example, performing the operation on "c" generates "cd" and performing the operation
on "zb" generates "zbac".

Return the value of the kth character in word, after enough operations have been done for
word to have at least k characters.

Note that the character 'z' can be changed to 'a' in the operation.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3304
bun fullcheck 3304
```
