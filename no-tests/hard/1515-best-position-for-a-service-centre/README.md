# 1515. Best Position for a Service Centre

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/best-position-for-a-service-centre/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A delivery company wants to build a new service center in a new city. The company knows the
positions of all the customers in this city on a 2D-Map and wants to build the new center in
a position such that the sum of the euclidean distances to all customers is minimum.

Given an array positions where positions[i] = [xi, yi] is the position of the ith customer on
the map, return the minimum sum of the euclidean distances to all customers.

In other words, you need to choose the position of the service center [xcentre, ycentre] such
that the following formula is minimized:

- Answers within 10-5 of the actual value will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1515
bun fullcheck 1515
```
