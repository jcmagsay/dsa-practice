# 3440. Reschedule Meetings for Maximum Free Time II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer eventTime denoting the duration of an event. You are also given two
integer arrays startTime and endTime, each of length n.

These represent the start and end times of n non-overlapping meetings that occur during the
event between time t = 0 and time t = eventTime, where the ith meeting occurs during the time
[startTime[i], endTime[i]].

You can reschedule at most one meeting by moving its start time while maintaining the same
duration, such that the meetings remain non-overlapping, to maximize the longest continuous
period of free time during the event.

Return the maximum amount of free time possible after rearranging the meetings.

Note that the meetings can not be rescheduled to a time outside the event and they should
remain non-overlapping.

Note: In this version, it is valid for the relative ordering of the meetings to change after
rescheduling one meeting.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3440
bun fullcheck 3440
```
