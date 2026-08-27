# 1444. Number of Ways of Cutting a Pizza

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a rectangular pizza represented as a rows x cols matrix containing the following
characters: 'A' (an apple) and '.' (empty cell) and given the integer k. You have to cut
the pizza into k pieces using k-1 cuts.

For each cut you choose the direction: vertical or horizontal, then you choose a cut
position at the cell boundary and cut the pizza into two pieces. If you cut the pizza
vertically, give the left part of the pizza to a person. If you cut the pizza horizontally,
give the upper part of the pizza to a person. Give the last piece of pizza to the last person.

Return the number of ways of cutting the pizza such that each piece contains at least one apple.
Since the answer can be a huge number, return this modulo 10^9 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1444
bun fullcheck 1444
```
