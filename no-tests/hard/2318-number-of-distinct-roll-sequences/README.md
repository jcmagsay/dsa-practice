# 2318. Number of Distinct Roll Sequences

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-distinct-roll-sequences/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n. You roll a fair 6-sided dice n times. Determine the total number
of distinct sequences of rolls possible such that the following conditions are satisfied:

1. The greatest common divisor of any adjacent values in the sequence is equal to 1.
2. There is at least a gap of 2 rolls between equal valued rolls. More formally, if the
   value of the ith roll is equal to the value of the jth roll, then abs(i - j) > 2.

Return the total number of distinct sequences possible. Since the answer may be very large,
return it modulo 109 + 7.

Two sequences are considered distinct if at least one element is different.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2318
bun fullcheck 2318
```
