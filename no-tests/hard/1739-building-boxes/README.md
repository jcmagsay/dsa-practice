# 1739. Building Boxes

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/building-boxes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a cubic storeroom where the width, length, and height of the room are all equal to n
units. You are asked to place n boxes in this room where each box is a cube of unit side
length. There are however some rules to placing the boxes:

- You can place the boxes anywhere on the floor.
- If box x is placed on top of the box y, then each side of the four vertical sides of the box
  y must either be adjacent to another box or to a wall.

Given an integer n, return the minimum possible number of boxes touching the floor.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1739
bun fullcheck 1739
```
