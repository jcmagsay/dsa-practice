# 1359. Count All Valid Pickup and Delivery Options

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given n orders, each order consists of a pickup and a delivery service.

Count all valid pickup/delivery possible sequences such that delivery(i) is always after
of pickup(i).

Since the answer may be too large, return it modulo 10^9 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1359
bun fullcheck 1359
```
