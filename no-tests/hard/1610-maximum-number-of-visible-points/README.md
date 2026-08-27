# 1610. Maximum Number of Visible Points

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-visible-points/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array points, an integer angle, and your location, where location = [posx, posy]
and points[i] = [xi, yi] both denote integral coordinates on the X-Y plane.

Initially, you are facing directly east from your position. You cannot move from your position,
but you can rotate. In other words, posx and posy cannot be changed. Your field of view in
degrees is represented by angle, determining how wide you can see from any given view direction.
Let d be the amount in degrees that you rotate counterclockwise. Then, your field of view is the
inclusive range of angles [d - angle/2, d + angle/2].

You can see some set of points if, for each point, the angle formed by the point, your position,
and the immediate east direction from your position is in your field of view.

There can be multiple points at one coordinate. There may be points at your location, and you
can always see these points regardless of your rotation. Points do not obstruct your vision to
other points.

Return the maximum number of points you can see.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1610
bun fullcheck 1610
```
