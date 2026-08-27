# 2412. Minimum Money Required Before Transactions

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-money-required-before-transactions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed 2D integer array transactions, where
transactions[i] = [costi, cashbacki].

The array describes transactions, where each transaction must be completed exactly once
in some order. At any given moment, you have a certain amount of money. In order to
complete transaction i, money >= costi must hold true. After performing a transaction,
money becomes money - costi + cashbacki.

Return the minimum amount of money required before any transaction so that all of the
transactions can be completed regardless of the order of the transactions.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2412
bun fullcheck 2412
```
