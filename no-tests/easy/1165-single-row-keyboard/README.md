# 1165. Single-Row Keyboard

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/single-row-keyboard/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a special keyboard with all keys in a single row.

Given a string keyboard of length 26 indicating the layout of the keyboard (indexed
from 0 to 25). Initially, your finger is at index 0. To type a character, you have
to move your finger to the index of the desired character. The time taken to move
your finger from index i to index j is |i - j|.

You want to type a string word. Write a function to calculate how much time it takes
to type it with one finger.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1165
bun fullcheck 1165
```
