# 1272. Remove Interval

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/remove-interval/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A set of real numbers can be represented as the union of several disjoint intervals,
where each interval is in the form [a, b). A real number x is in the set if one of
its intervals [a, b) contains x (i.e. a <= x < b).

You are given a sorted list of disjoint intervals intervals representing a set of
real numbers as described above, where intervals[i] = [ai, bi] represents the interval
[ai, bi). You are also given another interval toBeRemoved.

Return the set of real numbers with the interval toBeRemoved removed from intervals.
In other words, return the set of real numbers such that every x in the set is in
intervals but not in toBeRemoved. Your answer should be a sorted list of disjoint
intervals as described above.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1272
bun fullcheck 1272
```
