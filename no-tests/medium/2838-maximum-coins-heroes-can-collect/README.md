# 2838. Maximum Coins Heroes Can Collect

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-coins-heroes-can-collect/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a battle and n heroes are trying to defeat m monsters. You are given two 1-indexed
arrays of positive integers heroes and monsters of length n and m, respectively. heroes[i]
is the power of ith hero, and monsters[i] is the power of ith monster.

The ith hero can defeat the jth monster if monsters[j] <= heroes[i].

You are also given a 1-indexed array coins of length m consisting of positive integers.
coins[i] is the number of coins that each hero earns after defeating the ith monster.

Return an array ans of length n where ans[i] is the maximum number of coins that the ith
hero can collect from this battle.

Notes

- The health of a hero doesn't get reduced after defeating a monster.
- Multiple heroes can defeat a monster, but each monster can be defeated by a given hero
  only once.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2838
bun fullcheck 2838
```
