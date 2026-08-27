# 3015. Count the Number of Houses at a Certain Distance I

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given three positive integers n, x, and y.

In a city, there exist houses numbered 1 to n connected by n streets. There is a street
connecting the house numbered i with the house numbered i + 1 for all 1 <= i <= n - 1.
An additional street connects the house numbered x with the house numbered y.

For each k, such that 1 <= k <= n, you need to find the number of pairs of houses (house1,
house2) such that the minimum number of streets that need to be traveled to reach house2
from house1 is k.

Return a 1-indexed array result of length n where result[k] represents the total number
of pairs of houses such that the minimum streets required to reach one house from the
other is k.

Note that x and y can be equal.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3015
bun fullcheck 3015
```
