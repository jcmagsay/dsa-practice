# 2055. Plates Between Candles

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/plates-between-candles/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a long table with a line of plates and candles arranged on top of it. You are given
a 0-indexed string s consisting of characters '_' and '|' only, where a '_' represents a plate
and a '|' represents a candle.

You are also given a 0-indexed 2D integer array queries where queries[i] = [lefti, righti]
denotes the substring s[lefti...righti] (inclusive). For each query, you need to find the
number of plates between candles that are in the substring. A plate is considered between
candles if there is at least one candle to its left and at least one candle to its right
in the substring.

- For example, s = "||**||**|_", and a query [3, 8] denotes the substring "_||**|". The number
  of plates between candles in this substring is 2, as each of the two plates has at least one
  candle in the substring to its left and right.

Return an integer array answer where answer[i] is the answer to the ith query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2055
bun fullcheck 2055
```
