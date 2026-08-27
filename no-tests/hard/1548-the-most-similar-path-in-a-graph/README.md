# 1548. The Most Similar Path in a Graph

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/the-most-similar-path-in-a-graph/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We have n cities and m bi-directional roads where roads[i] = [ai, bi] connects city ai
with city bi. Each city has a name consisting of exactly three upper-case English letters
given in the string array names. Starting at any city x, you can reach any city y where
y != x (i.e., the cities and the roads are forming an undirected connected graph).

You will be given a string array targetPath. You should find a path in the graph of the
same length and with the minimum edit distance to targetPath.

You need to return the order of the nodes in the path with the minimum edit distance.
The path should be of the same length of targetPath and should be valid (i.e., there
should be a direct road between ans[i] and ans[i + 1]). If there are multiple answers
return any one of them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1548
bun fullcheck 1548
```
