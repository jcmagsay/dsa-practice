# 2446. Determine if Two Events Have Conflict

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/determine-if-two-events-have-conflict/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two arrays of strings that represent two inclusive events that happened on the
same day, event1 and event2, where:

- event1 = [startTime1, endTime1] and
- event2 = [startTime2, endTime2].

Event times are valid 24 hours format in the form of HH:MM.

A conflict happens when two events have some non-empty intersection (i.e., some moment is common
to both events).

Return true if there is a conflict between two events. Otherwise, return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2446
bun fullcheck 2446
```
