# 933. Number of Recent Calls

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-recent-calls/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a RecentCounter class which counts the number of recent requests within
a certain time frame.

Implement the RecentCounter class:

- RecentCounter() Initializes the counter with zero recent requests.
- int ping(int t) Adds a new request at time t, where t represents some time in
  milliseconds, and returns the number of requests that has happened in the past
  3000 milliseconds (including the new request). Specifically, return the number
  of requests that have happened in the inclusive range [t - 3000, t].

It is guaranteed that every call to ping uses a strictly larger value of t than
the previous call.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 933
bun fullcheck 933
```
