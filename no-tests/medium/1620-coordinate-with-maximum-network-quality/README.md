# 1620. Coordinate With Maximum Network Quality

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/coordinate-with-maximum-network-quality/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of network towers towers, where towers[i] = [xi, yi, qi] denotes the
ith network tower with location (xi, yi) and quality factor qi. All the coordinates are
integral coordinates on the X-Y plane, and the distance between the two coordinates is the
Euclidean distance.

You are also given an integer radius where a tower is reachable if the distance is less than
or equal to radius. Outside that distance, the signal becomes garbled, and the tower is not
reachable.

The signal quality of the ith tower at a coordinate (x, y) is calculated with the formula
⌊qi / (1 + d)⌋, where d is the distance between the tower and the coordinate. The network
quality at a coordinate is the sum of the signal qualities from all the reachable towers.

Return the array [cx, cy] representing the integral coordinate (cx, cy) where the network
quality is maximum. If there are multiple coordinates with the same network quality, return
the lexicographically minimum non-negative coordinate.

Note:

- A coordinate (x1, y1) is lexicographically smaller than (x2, y2) if either:
  - x1 < x2, or
  - x1 == x2 and y1 < y2.
- ⌊val⌋ is the greatest integer less than or equal to val (the floor function).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1620
bun fullcheck 1620
```
