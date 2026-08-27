# 3155. Maximum Number of Upgradable Servers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-number-of-upgradable-servers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n data centers and need to upgrade their servers.

You are given four arrays count, upgrade, sell, and money of length n, which show:

- The number of servers
- The cost of upgrading a single server
- The money you get by selling a server
- The money you initially have
- for each data center respectively.

Return an array answer, where for each data center, the corresponding element in answer
represents the maximum number of servers that can be upgraded.

Note that the money from one data center cannot be used for another data center.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3155
bun fullcheck 3155
```
