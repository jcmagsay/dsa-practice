# 2125. Number of Laser Beams in a Bank

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-laser-beams-in-a-bank/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Anti-theft security devices are activated inside a bank. You are given a 0-indexed binary string
array bank representing the floor plan of the bank, which is an m x n 2D matrix. bank[i]
represents the ith row, consisting of '0's and '1's. '0' means the cell is empty, while'1'
means the cell has a security device.

There is one laser beam between any two security devices if both conditions are met:

- The two devices are located on two different rows: r1 and r2, where r1 < r2.
- For each row i where r1 < i < r2, there are no security devices in the ith row.

Laser beams are independent, i.e., one beam does not interfere nor join with another.

Return the total number of laser beams in the bank.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2125
bun fullcheck 2125
```
