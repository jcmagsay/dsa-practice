# 1058. Minimize Rounding Error to Meet Target

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimize-rounding-error-to-meet-target/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of prices [p1,p2...,pn] and a target, round each price pi to Roundi(pi) so
that the rounded array [Round1(p1),Round2(p2)...,Roundn(pn)] sums to the given target.
Each operation Roundi(pi) could be either Floor(pi) or Ceil(pi).

Return the string "-1" if the rounded array is impossible to sum to target. Otherwise,
return the smallest rounding error, which is defined as Σ |Roundi(pi) - (pi)| for i from
1 to n, as a string with three places after the decimal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1058
bun fullcheck 1058
```
