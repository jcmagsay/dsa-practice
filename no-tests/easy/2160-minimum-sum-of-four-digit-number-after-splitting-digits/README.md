# 2160. Minimum Sum of Four Digit Number After Splitting Digits

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a positive integer num consisting of exactly four digits. Split num into two
new integers new1 and new2 by using the digits found in num. Leading zeros are allowed in
new1 and new2, and all the digits found in num must be used.

- For example, given num = 2932, you have the following digits: two 2's, one 9 and one 3.
  Some of the possible pairs [new1, new2] are [22, 93], [23, 92], [223, 9] and [2, 329].

Return the minimum possible sum of new1 and new2.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2160
bun fullcheck 2160
```
