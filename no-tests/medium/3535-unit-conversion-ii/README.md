# 3535. Unit Conversion II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/unit-conversion-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n types of units indexed from 0 to n - 1.

You are given a 2D integer array conversions of length n - 1, where
conversions[i] = [sourceUniti, targetUniti, conversionFactori]. This indicates
that a single unit of type sourceUniti is equivalent to conversionFactori units
of type targetUniti.

You are also given a 2D integer array queries of length q, where queries[i] = [unitAi, unitBi].

Return an array answer of length q where answer[i] is the number of units of type unitBi
equivalent to 1 unit of type unitAi, and can be represented as p/q where p and q are coprime.
Return each answer[i] as pq-1 modulo 109 + 7, where q-1 represents the multiplicative inverse
of q modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3535
bun fullcheck 3535
```
