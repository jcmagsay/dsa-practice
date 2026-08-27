# 1751. Maximum Number of Events That Can Be Attended II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of events where events[i] = [startDayi, endDayi, valuei]. The ith event
starts at startDayi and ends at endDayi, and if you attend this event, you will receive a value
of valuei. You are also given an integer k which represents the maximum number of events you can
attend.

You can only attend one event at a time. If you choose to attend an event, you must attend the
entire event. Note that the end day is inclusive: that is, you cannot attend two events where
one of them starts and the other ends on the same day.

Return the maximum sum of values that you can receive by attending events.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1751
bun fullcheck 1751
```
