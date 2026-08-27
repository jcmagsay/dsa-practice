# 1237. Find Positive Integer Solution for a Given Equation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a callable function f(x, y) with a hidden formula and a value z, reverse engineer
the formula and return all positive integer pairs x and y where f(x,y) == z. You may
return the pairs in any order.

While the exact formula is hidden, the function is monotonically increasing, i.e.:

- f(x, y) < f(x + 1, y)
- f(x, y) < f(x, y + 1)

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1237
bun fullcheck 1237
```
