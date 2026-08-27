# 2355. Maximum Number of Books You Can Take

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-books-you-can-take/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array books of length n where books[i] denotes the number of
books on the ith shelf of a bookshelf.

You are going to take books from a contiguous section of the bookshelf spanning from l to r
where 0 <= l <= r < n. For each index i in the range l <= i < r, you must take strictly fewer
books from shelf i than shelf i + 1.

Return the maximum number of books you can take from the bookshelf.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2355
bun fullcheck 2355
```
