# 1301. Number of Paths with Max Score

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-paths-with-max-score/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a square board of characters. You can move on the board starting at the bottom
right square marked with the character 'S'.

You need to reach the top left square marked with the character 'E'. The rest of the squares
are labeled either with a numeric character 1, 2, ..., 9 or with an obstacle 'X'. In one move
you can go up, left or up-left (diagonally) only if there is no obstacle there.

Return a list of two integers: the first integer is the maximum sum of numeric characters you
can collect, and the second is the number of such paths that you can take to get that maximum
sum, taken modulo 10^9 + 7.

In case there is no path, return [0, 0].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1301
bun fullcheck 1301
```
