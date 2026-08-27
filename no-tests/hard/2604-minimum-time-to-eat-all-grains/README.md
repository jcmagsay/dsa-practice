# 2604. Minimum Time to Eat All Grains

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-eat-all-grains/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n hens and m grains on a line. You are given the initial positions of the hens
and the grains in two integer arrays hens and grains of size n and m respectively.

Any hen can eat a grain if they are on the same position. The time taken for this is
negligible. One hen can also eat multiple grains.

In 1 second, a hen can move right or left by 1 unit. The hens can move simultaneously
and independently of each other.

Return the minimum time to eat all grains if the hens act optimally.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2604
bun fullcheck 2604
```
