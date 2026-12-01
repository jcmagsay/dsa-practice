# 200. Number of Islands

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-islands/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water),
return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally
or vertically. You may assume all four edges of the grid are all surrounded by water.

## Input constraints

- `1 <= rows, columns <= 300`
- Each cell is either `"0"` or `"1"`.

## Examples and test coverage

### Lite · core behavior

- **connected land**
  - Input: `[[["1","1","0"],["1","0","0"],["0","0","1"]]]`
  - Expected: `2`
- **all land is one island**
  - Input: `[[["1","1"],["1","1"]]]`
  - Expected: `1`
- **alternating land in one row**
  - Input: `[[["1","0","1","0","1"]]]`
  - Expected: `3`
- **bent path remains connected**
  - Input: `[[["1","0","0"],["1","1","0"],["0","1","1"]]]`
  - Expected: `1`
- **counts separated clusters**
  - Input: `[[["1","1","0","0"],["0","0","1","0"],["1","0","1","1"]]]`
  - Expected: `3`

### Hard · edge and outlier behavior

- **all water**
  - Input: `[[["0","0"],["0","0"]]]`
  - Expected: `0`
- **diagonal is separate**
  - Input: `[[["1","0"],["0","1"]]]`
  - Expected: `2`
- **one cell**
  - Input: `[[["1"]]]`
  - Expected: `1`
- **single water cell**
  - Input: `[[["0"]]]`
  - Expected: `0`
- **checkerboard uses no diagonal connections**
  - Input: `[[["1","0","1"],["0","1","0"],["1","0","1"]]]`
  - Expected: `5`

### Performance · O(rows × columns)

- flood-fills the maximum all-land grid (300 × 300)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 200
bun hard 200
bun perf 200
bun full 200
```
