# 1466. Reorder Routes to Make All Paths Lead to the City Zero

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n cities numbered from 0 to n - 1 and n - 1 roads such that there is only one way
to travel between two different cities (this network form a tree). Last year, The ministry
of transport decided to orient the roads in one direction because they are too narrow.

Roads are represented by connections where connections[i] = [ai, bi] represents a road from
city ai to city bi.

This year, there will be a big event in the capital (city 0), and many people want to travel
to this city.

Your task consists of reorienting some roads such that each city can visit the city 0. Return
the minimum number of edges changed.

It's guaranteed that each city can reach city 0 after reorder.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1466
bun fullcheck 1466
```
