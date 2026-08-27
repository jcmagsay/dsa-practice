# 2106. Maximum Fruits Harvested After at Most K Steps

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Fruits are available at some positions on an infinite x-axis. You are given a 2D integer array
fruits where fruits[i] = [positioni, amounti] depicts amounti fruits at the position positioni.
fruits is already sorted by positioni in ascending order, and each positioni is unique.

You are also given an integer startPos and an integer k. Initially, you are at the position
startPos. From any position, you can either walk to the left or right. It takes one step to
move one unit on the x-axis, and you can walk at most k steps in total. For every position
you reach, you harvest all the fruits at that position, and the fruits will disappear from
that position.

Return the maximum total number of fruits you can harvest.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2106
bun fullcheck 2106
```
