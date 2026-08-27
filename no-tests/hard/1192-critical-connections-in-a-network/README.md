# 1192. Critical Connections in a Network

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/critical-connections-in-a-network/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n servers numbered from 0 to n - 1 connected by undirected server-to-server connections
forming a network where connections[i] = [ai, bi] represents a connection between servers ai and
bi. Any server can reach other servers directly or indirectly through the network.

A critical connection is a connection that, if removed, will make some servers unable to reach
some other server.

Return all critical connections in the network in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1192
bun fullcheck 1192
```
