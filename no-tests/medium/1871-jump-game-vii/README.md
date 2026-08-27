# 1871. Jump Game VII

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/jump-game-vii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed binary string s and two integers minJump and maxJump. In the
beginning, you are standing at index 0, which is equal to '0'. You can move from index
i to index j if the following conditions are fulfilled:

- i + minJump <= j <= min(i + maxJump, s.length - 1), and
- s[j] == '0'.

Return true if you can reach index s.length - 1 in s, or false otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1871
bun fullcheck 1871
```
