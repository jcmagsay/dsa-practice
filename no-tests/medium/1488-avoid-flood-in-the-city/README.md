# 1488. Avoid Flood in The City

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/avoid-flood-in-the-city/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Your country has an infinite number of lakes. Initially, all the lakes are empty, but when it
rains over the nth lake, the nth lake becomes full of water. If it rains over a lake that is
full of water, there will be a flood. Your goal is to avoid floods in any lake.

Given an integer array rains where:

- rains[i] > 0 means there will be rains over the rains[i] lake.
- rains[i] == 0 means there are no rains this day and you can choose one lake this day and
  dry it.

Return an array ans where:

- ans.length == rains.length
- ans[i] == -1 if rains[i] > 0.
- ans[i] is the lake you choose to dry in the ith day if rains[i] == 0.

If there are multiple valid answers return any of them. If it is impossible to avoid flood return
an empty array.

Notice that if you chose to dry a full lake, it becomes empty, but if you chose to dry an empty
lake, nothing changes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1488
bun fullcheck 1488
```
