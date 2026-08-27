# 2695. Array Wrapper

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/array-wrapper/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Create a class ArrayWrapper that accepts an array of integers in its constructor.

This class should have two features:

- When two instances of this class are added together with the + operator, the resulting
  value is the sum of all the elements in both arrays.
- When the String() function is called on the instance, it will return a comma separated
  string surrounded by brackets. For example, [1,2,3].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2695
bun fullcheck 2695
```
