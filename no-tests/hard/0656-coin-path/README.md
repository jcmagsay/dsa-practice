# 656. Coin Path

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/coin-path/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array coins (1-indexed) of length n and an integer maxJump. You can
jump to any index i of the array coins if coins[i] != -1 and you have to pay coins[i] when you
visit index i. In addition to that, if you are currently at index i, you can only jump to any
index i + k where i + k <= n and k is a value in the range [1, maxJump].

You are initially positioned at index 1 (coins[1] is not -1). You want to find the path that
reaches index n with the minimum cost.

Return an integer array of the indices that you will visit in order so that you can reach
index n with the minimum cost. If there are multiple paths with the same cost, return the
lexicographically smallest such path. If it is not possible to reach index n, return an
empty array.

A path p1 = [Pa1, Pa2, ..., Pax] of length x is lexicographically smaller than
p2 = [Pb1, Pb2, ..., Pbx] of length y, if and only if at the first j where Paj and Pbj
differ, Paj < Pbj; when no such j exists, then x < y.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 656
bun fullcheck 656
```
