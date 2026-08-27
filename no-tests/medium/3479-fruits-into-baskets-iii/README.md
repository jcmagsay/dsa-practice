# 3479. Fruits Into Baskets III

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/fruits-into-baskets-iii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two arrays of integers, fruits and baskets, each of length n, where fruits[i]
represents the quantity of the ith type of fruit, and baskets[j] represents the capacity of
the jth basket.

From left to right, place the fruits according to these rules:

- Each fruit type must be placed in the leftmost available basket with a capacity greater
  than or equal to the quantity of that fruit type.
- Each basket can hold only one type of fruit.
- If a fruit type cannot be placed in any basket, it remains unplaced.

Return the number of fruit types that remain unplaced after all possible allocations are made.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3479
bun fullcheck 3479
```
