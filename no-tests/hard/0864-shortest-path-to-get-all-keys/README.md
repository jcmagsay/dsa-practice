# 864. Shortest Path to Get All Keys

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/shortest-path-to-get-all-keys/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n grid grid where:

- '.' is an empty cell.
- '#' is a wall.
- '@' is the starting point.
- Lowercase letters represent keys.
- Uppercase letters represent locks.

You start at the starting point and one move consists of walking one space in one of the
four cardinal directions. You cannot walk outside the grid, or walk into a wall.

If you walk over a key, you can pick it up and you cannot walk over a lock unless you have
its corresponding key.

For some 1 <= k <= 6, there is exactly one lowercase and one uppercase letter of the first
k letters of the English alphabet in the grid. This means that there is exactly one key for
each lock, and one lock for each key; and also that the letters used to represent the keys
and locks were chosen in the same order as the English alphabet.

Return the lowest number of moves to acquire all keys. If it is impossible, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 864
bun fullcheck 864
```
