# 2923. Find Champion I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-champion-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n teams numbered from 0 to n - 1 in a tournament.

Given a 0-indexed 2D boolean matrix grid of size n * n. For all i, j that 0 <= i, j <= n - 1
and i != j team i is stronger than team j if grid[i][j] == 1, otherwise, team j is stronger
than team i.

Team a will be the champion of the tournament if there is no team b that is stronger than
team a.

Return the team that will be the champion of the tournament.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2923
bun fullcheck 2923
```
