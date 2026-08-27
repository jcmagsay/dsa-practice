# 2819. Minimum Relative Loss After Buying Chocolates

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer array prices, which shows the chocolate prices and a 2D integer
array queries, where queries[i] = [ki, mi].

Alice and Bob went to buy some chocolates, and Alice suggested a way to pay for them, and
Bob agreed.

The terms for each query are as follows:

- If the price of a chocolate is less than or equal to ki, Bob pays for it.
- Otherwise, Bob pays ki of it, and Alice pays the rest.

Bob wants to select exactly mi chocolates such that his relative loss is minimized, more
formally, if, in total, Alice has paid ai and Bob has paid bi, Bob wants to minimize bi - ai.

Return an integer array ans where ans[i] is Bob's minimum relative loss possible for queries[i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2819
bun fullcheck 2819
```
