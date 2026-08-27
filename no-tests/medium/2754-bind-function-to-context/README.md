# 2754. Bind Function to Context

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/bind-function-to-context/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Enhance all functions to have the bindPolyfill method. When bindPolyfill is called with
a passed object obj, that object becomes the this context for the function.

For example, if you had the code:
function f() {
console.log('My context is ' + this.ctx);
}
f();

The output would be "My context is undefined". However, if you bound the function:
function f() {
console.log('My context is ' + this.ctx);
}
const boundFunc = f.boundPolyfill({ "ctx": "My Object" })
boundFunc();

The output should be "My context is My Object".

You may assume that a single non-null object will be passed to the bindPolyfill method.

Please solve it without the built-in Function.bind method.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2754
bun fullcheck 2754
```
