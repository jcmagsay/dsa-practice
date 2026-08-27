# 2692. Make Object Immutable

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/make-object-immutable/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a function that takes an object obj and returns a new immutable version of this object.

An immutable object is an object that can't be altered and will throw an error if any attempt
is made to alter it.

There are three types of error messages that can be produced from this new object.

- Attempting to modify a key on the object will result in this error message:
  - `Error Modifying: ${key}`.
- Attempting to modify an index on an array will result in this error message:
  - `Error Modifying Index: ${index}`.
- Attempting to call a method that mutates an array will result in this error message:
  - `Error Calling Method: ${methodName}`.
  - You may assume the only methods that can mutate an array
    are ['pop', 'push', 'shift', 'unshift', 'splice', 'sort', 'reverse'].

obj is a valid JSON object or array, meaning it is the output of JSON.parse().

Note that a string literal should be thrown, not an Error.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2692
bun fullcheck 2692
```
