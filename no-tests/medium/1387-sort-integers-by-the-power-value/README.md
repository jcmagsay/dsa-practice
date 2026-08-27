# 1387. Sort Integers by The Power Value

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sort-integers-by-the-power-value/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The power of an integer x is defined as the number of steps needed to transform x into
1 using the following steps:

- if x is even then x = x / 2
- if x is odd then x = 3 * x + 1

For example, the power of x = 3 is 7 because 3 needs 7 steps to become 1
(3 --> 10 --> 5 --> 16 --> 8 --> 4 --> 2 --> 1).

Given three integers lo, hi and k. The task is to sort all integers in the interval
[lo, hi] by the power value in ascending order, if two or more integers have the same
power value sort them by ascending order.

Return the kth integer in the range [lo, hi] sorted by the power value.

Notice that for any integer x (lo <= x <= hi) it is guaranteed that x will transform
into 1 using these steps and that the power of x is will fit in a 32-bit signed integer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1387
bun fullcheck 1387
```
