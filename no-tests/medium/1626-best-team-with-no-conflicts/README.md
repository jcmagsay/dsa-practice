# 1626. Best Team With No Conflicts

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/best-team-with-no-conflicts/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are the manager of a basketball team. For the upcoming tournament, you want to choose the
team with the highest overall score. The score of the team is the sum of scores of all the
players in the team.

However, the basketball team is not allowed to have conflicts. A conflict exists if a younger
player has a strictly higher score than an older player. A conflict does not occur between
players of the same age.

Given two lists, scores and ages, where each scores[i] and ages[i] represents the score and
age of the ith player, respectively, return the highest overall score of all possible basketball
teams.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1626
bun fullcheck 1626
```
