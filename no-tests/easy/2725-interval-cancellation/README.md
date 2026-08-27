# 2725. Interval Cancellation

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/interval-cancellation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a function fn, an array of arguments args, and an interval time t, return a cancel
function cancelFn.

After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.

> setTimeout(cancelFn, cancelTimeMs)

The function fn should be called with args immediately and then called again every t
milliseconds until cancelFn is called at cancelTimeMs ms.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2725
bun fullcheck 2725
```
