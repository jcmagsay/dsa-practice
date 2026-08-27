# 3385. Minimum Time to Break Locks II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-break-locks-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Bob is stuck in a dungeon and must break n locks, each requiring some amount of energy
to break. The required energy for each lock is stored in an array called strength where
strength[i] indicates the energy needed to break the ith lock.

To break a lock, Bob uses a sword with the following characteristics:

- The initial energy of the sword is 0.
- The initial factor X by which the energy of the sword increases is 1.
- Every minute, the energy of the sword increases by the current factor X.
- To break the ith lock, the energy of the sword must reach at least strength[i].
- After breaking a lock, the energy of the sword resets to 0, and the factor X increases by 1.

Your task is to determine the minimum time in minutes required for Bob to break all n locks
and escape the dungeon.

Return the minimum time required for Bob to break all n locks.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3385
bun fullcheck 3385
```
