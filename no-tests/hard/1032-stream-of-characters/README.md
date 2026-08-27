# 1032. Stream of Characters

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/stream-of-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design an algorithm that accepts a stream of characters and checks if a suffix of these
characters is a string of a given array of strings words.

For example, if words = ["abc", "xyz"] and the stream added the four characters (one by one)
'a', 'x', 'y', and 'z', your algorithm should detect that the suffix "xyz" of the characters
"axyz" matches "xyz" from words.

Implement the StreamChecker class:

- StreamChecker(String[] words) Initializes the object with the strings array words.
- boolean query(char letter) Accepts a new character from the stream and returns true if any
  non-empty suffix from the stream forms a word that is in words.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1032
bun fullcheck 1032
```
