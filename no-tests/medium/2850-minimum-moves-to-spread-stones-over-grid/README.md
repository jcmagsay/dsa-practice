# 2850. Minimum Moves to Spread Stones Over Grid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D integer matrix grid of size 3 * 3, representing the number of
stones in each cell. The grid contains exactly 9 stones, and there can be multiple stones
in a single cell.

In one move, you can move a single stone from its current cell to any other cell if the two
cells share a side.

Return the minimum number of moves required to place one stone in each cell.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2850
bun fullcheck 2850
```
