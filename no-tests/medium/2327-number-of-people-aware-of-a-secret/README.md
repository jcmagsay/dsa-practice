# 2327. Number of People Aware of a Secret

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-people-aware-of-a-secret/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

On day 1, one person discovers a secret.

You are given an integer delay, which means that each person will share the secret with a new
person every day, starting from delay days after discovering the secret. You are also given
an integer forget, which means that each person will forget the secret forget days after
discovering it. A person cannot share the secret on the same day they forgot it, or on any
day afterwards.

Given an integer n, return the number of people who know the secret at the end of day n.
Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2327
bun fullcheck 2327
```
