# 2021. Brightest Position on Street

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/brightest-position-on-street/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A perfectly straight street is represented by a number line. The street has street lamp(s)
on it and is represented by a 2D integer array lights. Each lights[i] = [positioni, rangei]
indicates that there is a street lamp at position positioni that lights up the area from
[positioni - rangei, positioni + rangei] (inclusive).

The brightness of a position p is defined as the number of street lamp that light up the
position p.

Given lights, return the brightest position on the street. If there are multiple brightest
positions, return the smallest one.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2021
bun fullcheck 2021
```
