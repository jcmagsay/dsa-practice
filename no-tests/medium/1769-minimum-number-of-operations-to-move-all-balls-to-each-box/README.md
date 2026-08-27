# 1769. Minimum Number of Operations to Move All Balls to Each Box

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n boxes. You are given a binary string boxes of length n, where boxes[i] is '0' if
the ith box is empty, and '1' if it contains one ball.

In one operation, you can move one ball from a box to an adjacent box. Box i is adjacent to
box j if abs(i - j) == 1. Note that after doing so, there may be more than one ball in some
boxes.

Return an array answer of size n, where answer[i] is the minimum number of operations needed
to move all the balls to the ith box.

Each answer[i] is calculated considering the initial state of the boxes.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1769
bun fullcheck 1769
```
