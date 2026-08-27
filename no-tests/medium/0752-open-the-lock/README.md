# 752. Open the Lock

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/open-the-lock/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a lock in front of you with 4 circular wheels. Each wheel has 10 slots: '0', '1', '2',
'3', '4', '5', '6', '7', '8', '9'. The wheels can rotate freely and wrap around: for example
we can turn '9' to be '0', or '0' to be '9'. Each move consists of turning one wheel one slot.

The lock initially starts at '0000', a string representing the state of the 4 wheels.

You are given a list of deadends dead ends, meaning if the lock displays any of these codes,
the wheels of the lock will stop turning and you will be unable to open it.

Given a target representing the value of the wheels that will unlock the lock, return the
minimum total number of turns required to open the lock, or -1 if it is impossible.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 752
bun fullcheck 752
```
