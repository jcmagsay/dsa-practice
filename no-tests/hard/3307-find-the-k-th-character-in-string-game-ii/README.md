# 3307. Find the K-th Character in String Game II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob are playing a game. Initially, Alice has a string word = "a".

You are given a positive integer k. You are also given an integer array operations,
where operations[i] represents the type of the ith operation.

Now Bob will ask Alice to perform all operations in sequence:

- If operations[i] == 0, append a copy of word to itself.
- If operations[i] == 1, generate a new string by changing each character in word to
  its next character in the English alphabet, and append it to the original word.
  For example, performing the operation on "c" generates "cd" and performing the
  operation on "zb" generates "zbac".

Return the value of the kth character in word after performing all the operations.

Note that the character 'z' can be changed to 'a' in the second type of operation.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3307
bun fullcheck 3307
```
