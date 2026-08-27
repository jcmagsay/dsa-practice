# 2325. Decode the Message

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/decode-the-message/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given the strings key and message, which represent a cipher key and a secret message,
respectively. The steps to decode message are as follows:

1. Use the first appearance of all 26 lowercase English letters in key as the order of the
   substitution table.
2. Align the substitution table with the regular English alphabet.
3. Each letter in message is then substituted using the table.
4. Spaces ' ' are transformed to themselves.
5. For example, given key = "happy boy" (actual key would have at least one instance of each
   letter in the alphabet), we have the partial substitution table of ('h' -> 'a', 'a' -> 'b',
   'p' -> 'c', 'y' -> 'd', 'b' -> 'e', 'o' -> 'f').

Return the decoded message.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2325
bun fullcheck 2325
```
