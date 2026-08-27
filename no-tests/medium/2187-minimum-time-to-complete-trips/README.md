# 2187. Minimum Time to Complete Trips

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-complete-trips/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array time where time[i] denotes the time taken by the ith bus to complete
one trip.

Each bus can make multiple trips successively; that is, the next trip can start immediately
after completing the current trip. Also, each bus operates independently; that is, the trips
of one bus do not influence the trips of any other bus.

You are also given an integer totalTrips, which denotes the number of trips all buses should
make in total. Return the minimum time required for all buses to complete at least totalTrips
trips.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2187
bun fullcheck 2187
```
