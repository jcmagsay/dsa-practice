# 1711. Count Good Meals

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-good-meals/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A good meal is a meal that contains exactly two different food items with a sum of deliciousness
equal to a power of two.

You can pick any two different foods to make a good meal.

Given an array of integers deliciousness where deliciousness[i] is the deliciousness of the
ith item of food, return the number of different good meals you can make from this list
modulo 109 + 7.

Note that items with different indices are considered different even if they have the same
deliciousness value.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1711
bun fullcheck 1711
```
