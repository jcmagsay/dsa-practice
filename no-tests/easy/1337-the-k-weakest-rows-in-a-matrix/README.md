# 1337. The K Weakest Rows in a Matrix

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n binary matrix mat of 1's (representing soldiers) and 0's (representing
civilians). The soldiers are positioned in front of the civilians. That is, all the 1's will
appear to the left of all the 0's in each row.

A row i is weaker than a row j if one of the following is true:

- The number of soldiers in row i is less than the number of soldiers in row j.
- Both rows have the same number of soldiers and i < j.

Return the indices of the k weakest rows in the matrix ordered from weakest to strongest.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1337
bun fullcheck 1337
```
