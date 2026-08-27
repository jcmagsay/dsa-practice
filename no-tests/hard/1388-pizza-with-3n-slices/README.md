# 1388. Pizza With 3n Slices

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/pizza-with-3n-slices/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a pizza with 3n slices of varying size, you and your friends will take slices
of pizza as follows:

- You will pick any pizza slice.
- Your friend Alice will pick the next slice in the anti-clockwise direction of your pick.
- Your friend Bob will pick the next slice in the clockwise direction of your pick.
- Repeat until there are no more slices of pizzas.

Given an integer array slices that represent the sizes of the pizza slices in a clockwise
direction, return the maximum possible sum of slice sizes that you can pick.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1388
bun fullcheck 1388
```
