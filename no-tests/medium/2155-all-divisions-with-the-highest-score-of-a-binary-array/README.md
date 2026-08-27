# 2155. All Divisions With the Highest Score of a Binary Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed binary array nums of length n. nums can be divided at index i
(where 0 <= i <= n) into two arrays (possibly empty) numsleft and numsright:

- numsleft has all the elements of nums between index 0 and i - 1 (inclusive), while numsright
  has all the elements of nums between index i and n - 1 (inclusive).
- If i == 0, numsleft is empty, while numsright has all the elements of nums.
- If i == n, numsleft has all the elements of nums, while numsright is empty.

The division score of an index i is the sum of the number of 0's in numsleft and the number
of 1's in numsright.

Return all distinct indices that have the highest possible division score. You may return
the answer in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2155
bun fullcheck 2155
```
