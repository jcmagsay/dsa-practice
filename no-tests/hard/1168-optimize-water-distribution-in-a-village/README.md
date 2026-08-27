# 1168. Optimize Water Distribution in a Village

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/optimize-water-distribution-in-a-village/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n houses in a village. We want to supply water for all the houses by building
wells and laying pipes.

For each house i, we can either build a well inside it directly with cost wells[i - 1]
(note the -1 due to 0-indexing), or pipe in water from another well to it. The costs
to lay pipes between houses are given by the array pipes where each
pipes[j] = [house1j, house2j, costj] represents the cost to connect house1j and house2j
together using a pipe. Connections are bidirectional, and there could be multiple valid
connections between the same two houses with different costs.

Return the minimum total cost to supply water to all houses.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1168
bun fullcheck 1168
```
