# 764. Largest Plus Sign

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/largest-plus-sign/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n. You have an n x n binary grid grid with all values initially
1's except for some indices given in the array mines. The ith element of the array mines
is defined as mines[i] = [xi, yi] where grid[xi][yi] == 0.

Return the order of the largest axis-aligned plus sign of 1's contained in grid. If
there is none, return 0.

An axis-aligned plus sign of 1's of order k has some center grid[r][c] == 1 along with four
arms of length k - 1 going up, down, left, and right, and made of 1's. Note that there could
be 0's or 1's beyond the arms of the plus sign, only the relevant area of the plus sign is
checked for 1's.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 764
bun fullcheck 764
```
