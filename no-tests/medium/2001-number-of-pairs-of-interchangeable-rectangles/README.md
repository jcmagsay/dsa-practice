# 2001. Number of Pairs of Interchangeable Rectangles

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given n rectangles represented by a 0-indexed 2D integer array rectangles,
where rectangles[i] = [widthi, heighti] denotes the width and height of the ith rectangle.

Two rectangles i and j (i < j) are considered interchangeable if they have the same
width-to-height ratio. More formally, two rectangles are interchangeable if
widthi/heighti == widthj/heightj (using decimal division, not integer division).

Return the number of pairs of interchangeable rectangles in rectangles.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2001
bun fullcheck 2001
```
