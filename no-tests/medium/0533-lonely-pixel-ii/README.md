# 533. Lonely Pixel II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/lonely-pixel-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an m x n picture consisting of black 'B' and white 'W' pixels and an integer target,
return the number of black lonely pixels.

A black lonely pixel is a character 'B' that located at a specific position (r, c) where:

- Row r and column c both contain exactly target black pixels.
- For all rows that have a black pixel at column c, they should be exactly the same as row r.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 533
bun fullcheck 533
```
