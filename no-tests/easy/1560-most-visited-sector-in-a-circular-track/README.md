# 1560. Most Visited Sector in a Circular Track

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/most-visited-sector-in-a-circular-track/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer n and an integer array rounds. We have a circular track which consists of n
sectors labeled from 1 to n. A marathon will be held on this track, the marathon consists of
m rounds. The ith round starts at sector rounds[i - 1] and ends at sector rounds[i]. For
example, round 1 starts at sector rounds[0] and ends at sector rounds[1]

Return an array of the most visited sectors sorted in ascending order.

Notice that you circulate the track in ascending order of sector numbers in the counter-clockwise
direction (See the first example).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1560
bun fullcheck 1560
```
