# 2167. Minimum Time to Remove All Cars Containing Illegal Goods

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed binary string s which represents a sequence of train cars. s[i] = '0'
denotes that the ith car does not contain illegal goods and s[i] = '1' denotes that the ith car
does contain illegal goods.

As the train conductor, you would like to get rid of all the cars containing illegal goods.
You can do any of the following three operations any number of times:

1. Remove a train car from the left end (i.e., remove s[0]) which takes 1 unit of time.
2. Remove a train car from the right end (i.e., remove s[s.length - 1]) which takes 1 unit
   of time.
3. Remove a train car from anywhere in the sequence which takes 2 units of time.

Return the minimum time to remove all the cars containing illegal goods.

Note that an empty sequence of cars is considered to have no cars containing illegal goods.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2167
bun fullcheck 2167
```
