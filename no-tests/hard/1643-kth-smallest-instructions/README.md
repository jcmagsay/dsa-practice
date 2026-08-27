# 1643. Kth Smallest Instructions

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/kth-smallest-instructions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Bob is standing at cell (0, 0), and he wants to reach destination: (row, column). He can only
travel right and down. You are going to help Bob by providing instructions for him to reach
destination.

The instructions are represented as a string, where each character is either:

- 'H', meaning move horizontally (go right), or
- 'V', meaning move vertically (go down).

Multiple instructions will lead Bob to destination. For example, if destination is (2, 3),
both "HHHVV" and "HVHVH" are valid instructions.

However, Bob is very picky. Bob has a lucky number k, and he wants the kth lexicographically
smallest instructions that will lead him to destination. k is 1-indexed.

Given an integer array destination and an integer k, return the kth lexicographically
smallest instructions that will take Bob to destination.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1643
bun fullcheck 1643
```
