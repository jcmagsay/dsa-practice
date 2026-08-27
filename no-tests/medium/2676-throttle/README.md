# 2676. Throttle

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/throttle/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a function fn and a time in milliseconds t, return a throttled version of that
function.

A throttled function is first called without delay and then, for a time interval of
t milliseconds, can't be executed but should store the latest function arguments provided
to call fn with them after the end of the delay.

For instance, t = 50ms, and the function was called at 30ms, 40ms, and 60ms.

At 30ms, without delay, the throttled function fn should be called with the arguments,
and calling the throttled function fn should be blocked for the following t milliseconds.

At 40ms, the function should just save arguments.

At 60ms, arguments should overwrite currently stored arguments from the second call because
the second and third calls are made before 80ms. Once the delay has passed, the throttled
function fn should be called with the latest arguments provided during the delay period,
and it should also create another delay period of 80ms + t.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2676
bun fullcheck 2676
```
