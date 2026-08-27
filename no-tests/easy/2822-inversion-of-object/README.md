# 2822. Inversion of Object

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/inversion-of-object/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an object or an array obj, return an inverted object or array invertedObj.

The invertedObj should have the keys of obj as values and the values of obj as keys.
The indices of array should be treated as keys.

The function should handle duplicates, meaning that if there are multiple keys in obj
with the same value, the invertedObj should map the value to an array containing all
corresponding keys.

It is guaranteed that the values in obj are only strings.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2822
bun fullcheck 2822
```
