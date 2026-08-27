# 361. Bomb Enemy

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/bomb-enemy/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an m x n matrix grid where each cell is either a wall 'W', an enemy 'E' or empty '0',
return the maximum enemies you can kill using one bomb. You can only place the bomb in an
empty cell.

The bomb kills all the enemies in the same row and column from the planted point until it
hits the wall since it is too strong to be destroyed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 361
bun fullcheck 361
```
