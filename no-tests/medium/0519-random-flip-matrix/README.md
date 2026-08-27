# 519. Random Flip Matrix

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/random-flip-matrix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an m x n binary grid matrix with all the values set 0 initially. Design an algorithm
to randomly pick an index (i, j) where matrix[i][j] == 0 and flips it to 1. All the indices
(i, j) where matrix[i][j] == 0 should be equally likely to be returned.

Optimize your algorithm to minimize the number of calls made to the built-in random function
of your language and optimize the time and space complexity.

Implement the Solution class:

- Solution(int m, int n) Initializes the object with the size of the binary matrix m and n.
- int[] flip() Returns a random index [i, j] of the matrix where matrix[i][j] == 0 and flips
  it to 1.
- void reset() Resets all the values of the matrix to be 0.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 519
bun fullcheck 519
```
