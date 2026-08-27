# 1035. Uncrossed Lines

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/uncrossed-lines/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integer arrays nums1 and nums2. We write the integers of nums1 and nums2
(in the order they are given) on two separate horizontal lines.

We may draw connecting lines: a straight line connecting two numbers nums1[i] and nums2[j]
such that:

- nums1[i] == nums2[j], and
- the line we draw does not intersect any other connecting (non-horizontal) line.

Note that a connecting line cannot intersect even at the endpoints (i.e., each number can only
belong to one connecting line).

Return the maximum number of connecting lines we can draw in this way.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1035
bun fullcheck 1035
```
