# 439. Ternary Expression Parser

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/ternary-expression-parser/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string expression representing arbitrarily nested ternary expressions,
evaluate the expression, and return the result of it.

You can always assume that the given expression is valid and only contains digits,
'?', ':', 'T', and 'F' where 'T' is true and 'F' is false. All the numbers in the
expression are one-digit numbers (i.e., in the range [0, 9]).

The conditional expressions group right-to-left (as usual in most languages), and
the result of the expression will always evaluate to either a digit, 'T' or 'F'.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 439
bun fullcheck 439
```
