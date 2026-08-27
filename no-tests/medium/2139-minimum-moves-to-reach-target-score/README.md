# 2139. Minimum Moves to Reach Target Score

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-score/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are playing a game with integers. You start with the integer 1 and you want to reach
the integer target.

In one move, you can either:

- Increment the current integer by one (i.e., x = x + 1).
- Double the current integer (i.e., x = 2 * x).

You can use the increment operation any number of times, however, you can only use the double
operation at most maxDoubles times.

Given the two integers target and maxDoubles, return the minimum number of moves needed to
reach target starting with 1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2139
bun fullcheck 2139
```
