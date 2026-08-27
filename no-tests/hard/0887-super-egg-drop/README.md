# 887. Super Egg Drop

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/super-egg-drop/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given k identical eggs and you have access to a building with n floors labeled
from 1 to n.

You know that there exists a floor f where 0 <= f <= n such that any egg dropped at a
floor higher than f will break, and any egg dropped at or below floor f will not break.

Each move, you may take an unbroken egg and drop it from any floor x (where 1 <= x <= n).
If the egg breaks, you can no longer use it. However, if the egg does not break, you may
reuse it in future moves.

Return the minimum number of moves that you need to determine with certainty what the
value of f is.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 887
bun fullcheck 887
```
