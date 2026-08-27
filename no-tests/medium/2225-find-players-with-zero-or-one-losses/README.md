# 2225. Find Players With Zero or One Losses

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-players-with-zero-or-one-losses/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array matches where matches[i] = [winneri, loseri] indicates that
the player winneri defeated player loseri in a match.

Return a list answer of size 2 where:

- answer[0] is a list of all players that have not lost any matches.
- answer[1] is a list of all players that have lost exactly one match.

The values in the two lists should be returned in increasing order.

Note:

- You should only consider the players that have played at least one match.
- The testcases will be generated such that no two matches will have the same outcome.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2225
bun fullcheck 2225
```
