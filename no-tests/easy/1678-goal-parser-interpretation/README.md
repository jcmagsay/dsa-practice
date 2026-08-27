# 1678. Goal Parser Interpretation

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/goal-parser-interpretation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You own a Goal Parser that can interpret a string command. The command consists of an alphabet
of "G", "()" and/or "(al)" in some order. The Goal Parser will interpret "G" as the string
"G", "()" as the string "o", and "(al)" as the string "al". The interpreted strings are then
concatenated in the original order.

Given the string command, return the Goal Parser's interpretation of command.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1678
bun fullcheck 1678
```
