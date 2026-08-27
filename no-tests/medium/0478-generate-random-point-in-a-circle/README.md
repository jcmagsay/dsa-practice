# 478. Generate Random Point in a Circle

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/generate-random-point-in-a-circle/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the radius and the position of the center of a circle, implement the function randPoint
which generates a uniform random point inside the circle.

Implement the Solution class:

- Solution(double radius, double x_center, double y_center) initializes the object with the
  radius of the circle radius and the position of the center (x_center, y_center).
- randPoint() returns a random point inside the circle. A point on the circumference of the
  circle is considered to be in the circle. The answer is returned as an array [x, y].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 478
bun fullcheck 478
```
