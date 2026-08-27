# 699. Falling Squares

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/falling-squares/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are several squares being dropped onto the X-axis of a 2D plane.

You are given a 2D integer array positions where positions[i] = [lefti, sideLengthi]
represents the ith square with a side length of sideLengthi that is dropped with its
left edge aligned with X-coordinate lefti.

Each square is dropped one at a time from a height above any landed squares. It then
falls downward (negative Y direction) until it either lands on the top side of another
square or on the X-axis. A square brushing the left/right side of another square does
not count as landing on it. Once it lands, it freezes in place and cannot be moved.

After each square is dropped, you must record the height of the current tallest stack
of squares.

Return an integer array ans where ans[i] represents the height described above after
dropping the ith square.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 699
bun fullcheck 699
```
