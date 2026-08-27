# 1924. Erect the Fence II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/erect-the-fence-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 2D integer array trees where trees[i] = [xi, yi] represents the location
of the ith tree in the garden.

You are asked to fence the entire garden using the minimum length of rope possible. The garden
is well-fenced only if all the trees are enclosed and the rope used forms a perfect circle.
A tree is considered enclosed if it is inside or on the border of the circle.

More formally, you must form a circle using the rope with a center (x, y) and radius r where
all trees lie inside or on the circle and r is minimum.

Return the center and radius of the circle as a length 3 array [x, y, r]. Answers within 10-5
of the actual answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1924
bun fullcheck 1924
```
