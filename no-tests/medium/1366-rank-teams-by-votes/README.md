# 1366. Rank Teams by Votes

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/rank-teams-by-votes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a special ranking system, each voter gives a rank from highest to lowest to all
teams participating in the competition.

The ordering of teams is decided by who received the most position-one votes. If two
or more teams tie in the first position, we consider the second position to resolve
the conflict, if they tie again, we continue this process until the ties are resolved.
If two or more teams are still tied after considering all positions, we rank them
alphabetically based on their team letter.

You are given an array of strings votes which is the votes of all voters in the ranking
systems. Sort all teams according to the ranking system described above.

Return a string of all teams sorted by the ranking system.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1366
bun fullcheck 1366
```
