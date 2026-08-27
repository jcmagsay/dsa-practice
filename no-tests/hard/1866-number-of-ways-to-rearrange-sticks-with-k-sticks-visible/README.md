# 1866. Number of Ways to Rearrange Sticks With K Sticks Visible

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n uniquely-sized sticks whose lengths are integers from 1 to n. You want to arrange
the sticks such that exactly k sticks are visible from the left. A stick is visible from the
left if there are no longer sticks to the left of it.

- For example, if the sticks are arranged [1,3,2,5,4], then the sticks with lengths 1, 3,
  and 5 are visible from the left.

Given n and k, return the number of such arrangements. Since the answer may be large, return
it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1866
bun fullcheck 1866
```
