# 851. Loud and Rich

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/loud-and-rich/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a group of n people labeled from 0 to n - 1 where each person has a different amount
of money and a different level of quietness.

You are given an array richer where richer[i] = [ai, bi] indicates that ai has more money than
bi and an integer array quiet where quiet[i] is the quietness of the ith person. All the given
data in richer are logically correct (i.e., the data will not lead you to a situation where x
is richer than y and y is richer than x at the same time).

Return an integer array answer where answer[x] = y if y is the least quiet person (that is,
the person y with the smallest value of quiet[y]) among all people who definitely have equal
to or more money than the person x.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 851
bun fullcheck 851
```
