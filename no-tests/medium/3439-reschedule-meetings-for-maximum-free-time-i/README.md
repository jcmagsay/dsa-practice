# 3439. Reschedule Meetings for Maximum Free Time I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer eventTime denoting the duration of an event, where the event occurs
from time t = 0 to time t = eventTime.

You are also given two integer arrays startTime and endTime, each of length n. These represent
the start and end time of n non-overlapping meetings, where the ith meeting occurs during the
time [startTime[i], endTime[i]].

You can reschedule at most k meetings by moving their start time while maintaining the same
duration, to maximize the longest continuous period of free time during the event.

The relative order of all the meetings should stay the same and they should remain
non-overlapping.

Return the maximum amount of free time possible after rearranging the meetings.

Note that the meetings can not be rescheduled to a time outside the event.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3439
bun fullcheck 3439
```
