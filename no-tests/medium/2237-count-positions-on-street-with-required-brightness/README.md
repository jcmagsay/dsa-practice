# 2237. Count Positions on Street With Required Brightness

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-positions-on-street-with-required-brightness/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n. A perfectly straight street is represented by a number line
ranging from 0 to n - 1. You are given a 2D integer array lights representing the street
lamp(s) on the street. Each lights[i] = [positioni, rangei] indicates that there is a
street lamp at position positioni that lights up the area from
[max(0, positioni - rangei), min(n - 1, positioni + rangei)] (inclusive).

The brightness of a position p is defined as the number of street lamps that light up the
position p. You are given a 0-indexed integer array requirement of size n where
requirement[i] is the minimum brightness of the ith position on the street.

Return the number of positions i on the street between 0 and n - 1 that have a brightness
of at least requirement[i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2237
bun fullcheck 2237
```
