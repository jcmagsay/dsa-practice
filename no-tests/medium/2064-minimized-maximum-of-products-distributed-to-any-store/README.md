# 2064. Minimized Maximum of Products Distributed to Any Store

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n indicating there are n specialty retail stores. There are m product
types of varying amounts, which are given as a 0-indexed integer array quantities, where
quantities[i] represents the number of products of the ith product type.

You need to distribute all products to the retail stores following these rules:

- A store can only be given at most one product type but can be given any amount of it.
- After distribution, each store will have been given some number of products (possibly 0).
  Let x represent the maximum number of products given to any store. You want x to be as small
  as possible, i.e., you want to minimize the maximum number of products that are given to any
  store.

Return the minimum possible x.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2064
bun fullcheck 2064
```
