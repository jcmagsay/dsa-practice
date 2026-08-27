# 403. Frog Jump

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/frog-jump/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A frog is crossing a river. The river is divided into some number of units, and at each
unit, there may or may not exist a stone. The frog can jump on a stone, but it must not
jump into the water.

Given a list of stones positions (in units) in sorted ascending order, determine if the
frog can cross the river by landing on the last stone. Initially, the frog is on the
first stone and assumes the first jump must be 1 unit.

If the frog's last jump was k units, its next jump must be either k - 1, k, or k + 1
units. The frog can only jump in the forward direction.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 403
bun fullcheck 403
```
