# 1300. Sum of Mutated Array Closest to Target

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array arr and a target value target, return the integer value such that when
we change all the integers larger than value in the given array to be equal to value, the
sum of the array gets as close as possible (in absolute difference) to target.

In case of a tie, return the minimum such integer.

Notice that the answer is not neccesarilly a number from arr.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1300
bun fullcheck 1300
```
