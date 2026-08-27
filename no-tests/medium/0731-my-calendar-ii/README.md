# 731. My Calendar II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/my-calendar-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are implementing a program to use as your calendar. We can add a new event if adding the
event will not cause a triple booking.

A triple booking happens when three events have some non-empty intersection (i.e., some moment
is common to all the three events.).

The event can be represented as a pair of integers startTime and endTime that represents a
booking on the half-open interval [startTime, endTime), the range of real numbers x such that
startTime <= x < endTime.

Implement the MyCalendarTwo class:

- MyCalendarTwo() Initializes the calendar object.
- boolean book(int startTime, int endTime) Returns true if the event can be added to the calendar
  successfully without causing a triple booking. Otherwise, return false and do not add the event
  to the calendar.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 731
bun fullcheck 731
```
