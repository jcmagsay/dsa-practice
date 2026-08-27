# 3480. Maximize Subarrays After Removing One Conflicting Pair

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n which represents an array nums containing the numbers from
1 to n in order. Additionally, you are given a 2D array conflictingPairs, where
conflictingPairs[i] = [a, b] indicates that a and b form a conflicting pair.

Remove exactly one element from conflictingPairs. Afterward, count the number of
non-empty subarrays of nums which do not contain both a and b for any remaining
conflicting pair [a, b].

Return the maximum number of subarrays possible after removing exactly one conflicting pair.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3480
bun fullcheck 3480
```
