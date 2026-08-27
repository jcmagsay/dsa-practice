# 667. Beautiful Arrangement II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/beautiful-arrangement-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two integers n and k, construct a list answer that contains n different positive integers
ranging from 1 to n and obeys the following requirement:

- Suppose this list is answer = [a1, a2, a3, ... , an], then the list [|a1 - a2|, |a2 - a3|,
  |a3 - a4|, ... , |an-1 - an|] has exactly k distinct integers.

Return the list answer. If there multiple valid answers, return any of them.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 667
bun fullcheck 667
```
