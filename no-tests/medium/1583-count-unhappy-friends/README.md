# 1583. Count Unhappy Friends

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-unhappy-friends/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a list of preferences for n friends, where n is always even.

For each person i, preferences[i] contains a list of friends sorted in the order of preference.
In other words, a friend earlier in the list is more preferred than a friend later in the list.
Friends in each list are denoted by integers from 0 to n-1.

All the friends are divided into pairs. The pairings are given in a list pairs, where
pairs[i] = [xi, yi] denotes xi is paired with yi and yi is paired with xi.

However, this pairing may cause some of the friends to be unhappy. A friend x is unhappy if x
is paired with y and there exists a friend u who is paired with v but:

- x prefers u over y, and
- u prefers x over v.

Return the number of unhappy friends.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1583
bun fullcheck 1583
```
