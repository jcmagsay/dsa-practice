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

## Examples

### Obvious cases

**connected land**

- Input arguments: `[[["1","1","0"],["1","0","0"],["0","0","1"]]]`
- Expected: `2`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","1","0"],["1","0","0"],["0","0","1"]]` starts exactly `2` connected component(s). Diagonal contact does not join components.

**all land is one island**

- Input arguments: `[[["1","1"],["1","1"]]]`
- Expected: `1`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","1"],["1","1"]]` starts exactly `1` connected component(s). Diagonal contact does not join components.

**alternating land in one row**

- Input arguments: `[[["1","0","1","0","1"]]]`
- Expected: `3`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","0","1","0","1"]]` starts exactly `3` connected component(s). Diagonal contact does not join components.

**bent path remains connected**

- Input arguments: `[[["1","0","0"],["1","1","0"],["0","1","1"]]]`
- Expected: `1`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","0","0"],["1","1","0"],["0","1","1"]]` starts exactly `1` connected component(s). Diagonal contact does not join components.

**counts separated clusters**

- Input arguments: `[[["1","1","0","0"],["0","0","1","0"],["1","0","1","1"]]]`
- Expected: `3`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","1","0","0"],["0","0","1","0"],["1","0","1","1"]]` starts exactly `3` connected component(s). Diagonal contact does not join components.

### Edge and outlier cases

**all water**

- Input arguments: `[[["0","0"],["0","0"]]]`
- Expected: `0`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["0","0"],["0","0"]]` starts exactly `0` connected component(s). Diagonal contact does not join components.

**diagonal is separate**

- Input arguments: `[[["1","0"],["0","1"]]]`
- Expected: `2`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","0"],["0","1"]]` starts exactly `2` connected component(s). Diagonal contact does not join components.

**one cell**

- Input arguments: `[[["1"]]]`
- Expected: `1`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1"]]` starts exactly `1` connected component(s). Diagonal contact does not join components.

**single water cell**

- Input arguments: `[[["0"]]]`
- Expected: `0`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["0"]]` starts exactly `0` connected component(s). Diagonal contact does not join components.

**checkerboard uses no diagonal connections**

- Input arguments: `[[["1","0","1"],["0","1","0"],["1","0","1"]]]`
- Expected: `5`

**Why this is correct:** Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in `[["1","0","1"],["0","1","0"],["1","0","1"]]` starts exactly `5` connected component(s). Diagonal contact does not join components.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 200
bun fullcheck 200
bun perfcheck 200
```
