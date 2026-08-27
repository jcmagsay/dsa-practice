# 2804. Array Prototype ForEach

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/array-prototype-foreach/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write your version of method forEach that enhances all arrays such that you can call the
array.forEach(callback, context) method on any array and it will execute callback on each
element of the array. Method forEach should not return anything.

callback accepts the following arguments:

- currentValue - represents the current element being processed in the array. It is the
  value of the element in the current iteration.
- index - represents the index of the current element being processed in the array.
- array - represents the array itself, allowing access to the entire array within the
  callback function.

The context is the object that should be passed as the function context parameter to the
callback function, ensuring that the this keyword within the callback function refers to
this context object.

Try to implement it without using the built-in array methods.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2804
bun fullcheck 2804
```
