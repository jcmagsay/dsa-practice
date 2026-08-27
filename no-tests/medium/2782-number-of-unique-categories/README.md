# 2782. Number of Unique Categories

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-unique-categories/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n and an object categoryHandler of class CategoryHandler.

There are n elements, numbered from 0 to n - 1. Each element has a category, and your task
is to find the number of unique categories.

The class CategoryHandler contains the following function, which may help you:

- boolean haveSameCategory(integer a, integer b): Returns true if a and b are in the same
  category and false otherwise. Also, if either a or b is not a valid number (i.e. it's greater
  than or equal to nor less than 0), it returns false.

Return the number of unique categories.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2782
bun fullcheck 2782
```
