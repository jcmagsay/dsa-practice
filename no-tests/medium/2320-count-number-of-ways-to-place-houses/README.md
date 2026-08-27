# 2320. Count Number of Ways to Place Houses

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-number-of-ways-to-place-houses/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a street with n * 2 plots, where there are n plots on each side of the street. The plots
on each side are numbered from 1 to n. On each plot, a house can be placed.

Return the number of ways houses can be placed such that no two houses are adjacent to each other
on the same side of the street. Since the answer may be very large, return it modulo 109 + 7.

Note that if a house is placed on the ith plot on one side of the street, a house can also be
placed on the ith plot on the other side of the street.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2320
bun fullcheck 2320
```
