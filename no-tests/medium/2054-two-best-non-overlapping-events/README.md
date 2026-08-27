# 2054. Two Best Non-Overlapping Events

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/two-best-non-overlapping-events/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D integer array of events where
events[i] = [startTimei, endTimei, valuei]. The ith event starts at
startTimei and ends at endTimei, and if you attend this event, you will
receive a value of valuei. You can choose at most two non-overlapping
events to attend such that the sum of their values is maximized.

Return this maximum sum.

Note that the start time and end time is inclusive: that is, you cannot
attend two events where one of them starts and the other ends at the
same time. More specifically, if you attend an event with end time t,
the next event must start at or after t + 1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2054
bun fullcheck 2054
```
