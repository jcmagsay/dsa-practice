# 2715. Timeout Cancellation

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/timeout-cancellation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a function fn, an array of arguments args, and a timeout t in milliseconds,
return a cancel function cancelFn.

After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.

> setTimeout(cancelFn, cancelTimeMs)

Initially, the execution of the function fn should be delayed by t milliseconds.

If, before the delay of t milliseconds, the function cancelFn is invoked, it should
cancel the delayed execution of fn. Otherwise, if cancelFn is not invoked within the
specified delay t, fn should be executed with the provided args as arguments.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2715
bun fullcheck 2715
```
