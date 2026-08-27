# 1402. Reducing Dishes

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/reducing-dishes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A chef has collected data on the satisfaction level of his n dishes.
Chef can cook any dish in 1 unit of time.

Like-time coefficient of a dish is defined as the time taken to cook
that dish including previous dishes multiplied by its satisfaction
level i.e. time[i] * satisfaction[i].

Return the maximum sum of like-time coefficient that the chef can
obtain after dishes preparation.

Dishes can be prepared in any order and the chef can discard some
dishes to get this maximum value.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1402
bun fullcheck 1402
```
