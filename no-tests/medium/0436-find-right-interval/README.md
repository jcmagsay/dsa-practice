# 436. Find Right Interval

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-right-interval/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of intervals, where intervals[i] = [starti, endi] and each
starti is unique.

The right interval for an interval i is an interval j such that startj >= endi and
startj is minimized. Note that i may equal j.

Return an array of right interval indices for each interval i. If no right interval
exists for interval i, then put -1 at index i.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 436
bun fullcheck 436
```
