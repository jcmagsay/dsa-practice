# 2178. Maximum Split of Positive Even Integers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-split-of-positive-even-integers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer finalSum. Split it into a sum of a maximum number of unique
positive even integers.

- For example, given finalSum = 12, the following splits are valid (unique positive even
  integers summing up to finalSum): (12), (2 + 10), (2 + 4 + 6), and (4 + 8). Among them,
  (2 + 4 + 6) contains the maximum number of integers. Note that finalSum cannot be split
  into (2 + 2 + 4 + 4) as all the numbers should be unique.

Return a list of integers that represent a valid split containing a maximum number of
integers. If no valid split exists for finalSum, return an empty list. You may return
the integers in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2178
bun fullcheck 2178
```
