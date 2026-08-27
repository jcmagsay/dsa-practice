# 2712. Minimum Cost to Make All Characters Equal

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed binary string s of length n on which you can apply two types
of operations:

- Choose an index i and invert all characters from index 0 to index i (both inclusive),
  with a cost of i + 1
- Choose an index i and invert all characters from index i to index n - 1 (both inclusive),
  with a cost of n - i

Return the minimum cost to make all characters of the string equal.

Invert a character means if its value is '0' it becomes '1' and vice-versa.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2712
bun fullcheck 2712
```
