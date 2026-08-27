# 754. Reach a Number

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reach-a-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are standing at position 0 on an infinite number line. There is a destination at
position target.

You can make some number of moves numMoves so that:

- On each move, you can either go left or right.
- During the ith move (starting from i == 1 to i == numMoves), you take i steps in the
  chosen direction.

Given the integer target, return the minimum number of moves required (i.e., the minimum
numMoves) to reach the destination.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 754
bun fullcheck 754
```
