# 732. My Calendar III

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/my-calendar-iii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A k-booking happens when k events have some non-empty intersection (i.e., there is some time
that is common to all k events.)

You are given some events [startTime, endTime), after each given event, return an integer k
representing the maximum k-booking between all the previous events.

Implement the MyCalendarThree class:

- MyCalendarThree() Initializes the object.
- int book(int startTime, int endTime) Returns an integer k representing the largest integer
  such that there exists a k-booking in the calendar.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 732
bun fullcheck 732
```
