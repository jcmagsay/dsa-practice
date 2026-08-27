# 2491. Divide Players Into Teams of Equal Skill

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer array skill of even length n where skill[i] denotes the
skill of the ith player. Divide the players into n / 2 teams of size 2 such that the total
skill of each team is equal.

The chemistry of a team is equal to the product of the skills of the players on that team.

Return the sum of the chemistry of all the teams, or return -1 if there is no way to divide
the players into teams such that the total skill of each team is equal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2491
bun fullcheck 2491
```
