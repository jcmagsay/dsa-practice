# 3067. Count Pairs of Connectable Servers in a Weighted Tree Network

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an unrooted weighted tree with n vertices representing servers numbered from 0
to n - 1, an array edges where edges[i] = [ai, bi, weighti] represents a bidirectional edge
between vertices ai and bi of weight weighti. You are also given an integer signalSpeed.

Two servers a and b are connectable through a server c if:

- a < b, a != c and b != c.
- The distance from c to a is divisible by signalSpeed.
- The distance from c to b is divisible by signalSpeed.
- The path from c to b and the path from c to a do not share any edges.

Return an integer array count of length n where count[i] is the number of server pairs that are
connectable through the server i.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3067
bun fullcheck 3067
```
