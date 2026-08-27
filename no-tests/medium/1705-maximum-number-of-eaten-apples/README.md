# 1705. Maximum Number of Eaten Apples

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-eaten-apples/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a special kind of apple tree that grows apples every day for n days. On the ith day,
the tree grows apples[i] apples that will rot after days[i] days, that is on day i + days[i]
the apples will be rotten and cannot be eaten. On some days, the apple tree does not grow any
apples, which are denoted by apples[i] == 0 and days[i] == 0.

You decided to eat at most one apple a day (to keep the doctors away). Note that you can keep
eating after the first n days.

Given two integer arrays days and apples of length n, return the maximum number of apples you
can eat.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1705
bun fullcheck 1705
```
