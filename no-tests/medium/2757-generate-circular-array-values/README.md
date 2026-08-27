# 2757. Generate Circular Array Values

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/generate-circular-array-values/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a circular array arr and an integer startIndex, return a generator object gen that
yields values from arr.

The first time gen.next() is called on the generator, it should should yield arr[startIndex].

Each subsequent time gen.next() is called, an integer jump will be passed into the function
(Ex: gen.next(-3)).

- If jump is positive, the index should increase by that value, however if the current index
  is the last index, it should instead jump to the first index.
- If jump is negative, the index should decrease by the magnitude of that value, however if
  the current index is the first index, it should instead jump to the last index.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2757
bun fullcheck 2757
```
