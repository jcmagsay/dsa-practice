# 921. Minimum Add to Make Parentheses Valid

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A parentheses string is valid if and only if:

- It is the empty string,
- It can be written as AB (A concatenated with B), where A and B are valid strings, or
- It can be written as (A), where A is a valid string.

You are given a parentheses string s. In one move, you can insert a parenthesis at any position
of the string.

- For example, if s = "()))", you can insert an opening parenthesis to be "(()))" or a closing
  parenthesis to be "())))".

Return the minimum number of moves required to make s valid.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 921
bun fullcheck 921
```
