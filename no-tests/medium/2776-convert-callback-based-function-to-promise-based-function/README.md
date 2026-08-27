# 2776. Convert Callback Based Function to Promise Based Function

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/convert-callback-based-function-to-promise-based-function/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a function that accepts another function fn and converts the callback-based function into
a promise-based function.

The function fn takes a callback as its first argument, along with any additional arguments
args passed as separate inputs.

The promisify function returns a new function that should return a promise. The promise should
resolve with the argument passed as the first parameter of the callback when the callback is
invoked without error, and reject with the error when the callback is called with an error as
the second argument.

The following is an example of a function that could be passed into promisify.
function sum(callback, a, b) {
if (a < 0 || b < 0) {
const err = Error('a and b must be positive');
callback(undefined, err);
} else {
callback(a + b);
}
}

This is the equivalent code based on promises:

async function sum(a, b) {
if (a < 0 || b < 0) {
throw Error('a and b must be positive');
} else {
return a + b;
}
}

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2776
bun fullcheck 2776
```
