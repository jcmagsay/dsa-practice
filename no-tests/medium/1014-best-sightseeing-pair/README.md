# 1014. Best Sightseeing Pair

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/best-sightseeing-pair/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array values where values[i] represents the value of the ith sightseeing
spot. Two sightseeing spots i and j have a distance j - i between them.

The score of a pair (i < j) of sightseeing spots is values[i] + values[j] + i - j: the sum of the
values of the sightseeing spots, minus the distance between them.

Return the maximum score of a pair of sightseeing spots.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1014
bun fullcheck 1014
```
