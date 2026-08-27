# 2300. Successful Pairs of Spells and Potions

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two positive integer arrays spells and potions, of length n and m respectively,
where spells[i] represents the strength of the ith spell and potions[j] represents the strength
of the jth potion.

You are also given an integer success. A spell and potion pair is considered successful if the
product of their strengths is at least success.

Return an integer array pairs of length n where pairs[i] is the number of potions that will form
a successful pair with the ith spell.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2300
bun fullcheck 2300
```
