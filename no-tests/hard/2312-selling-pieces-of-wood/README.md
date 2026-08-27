# 2312. Selling Pieces of Wood

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/selling-pieces-of-wood/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers m and n that represent the height and width of a rectangular piece
of wood. You are also given a 2D integer array prices, where prices[i] = [hi, wi, pricei]
indicates you can sell a rectangular piece of wood of height hi and width wi for pricei dollars.

To cut a piece of wood, you must make a vertical or horizontal cut across the entire height
or width of the piece to split it into two smaller pieces. After cutting a piece of wood into
some number of smaller pieces, you can sell pieces according to prices. You may sell multiple
pieces of the same shape, and you do not have to sell all the shapes. The grain of the wood
makes a difference, so you cannot rotate a piece to swap its height and width.

Return the maximum money you can earn after cutting an m x n piece of wood.

Note that you can cut the piece of wood as many times as you want.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2312
bun fullcheck 2312
```
