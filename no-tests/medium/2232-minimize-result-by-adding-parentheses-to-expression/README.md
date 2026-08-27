# 2232. Minimize Result by Adding Parentheses to Expression

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string expression of the form "<num1>+<num2>" where <num1>
and <num2> represent positive integers.

Add a pair of parentheses to expression such that after the addition of parentheses,
expression is a valid mathematical expression and evaluates to the smallest possible
value. The left parenthesis must be added to the left of '+' and the right parenthesis
must be added to the right of '+'.

Return expression after adding a pair of parentheses such that expression evaluates to the
smallest possible value. If there are multiple answers that yield the same result, return
any of them.

The input has been generated such that the original value of expression, and the value of
expression after adding any pair of parentheses that meets the requirements fits within
a signed 32-bit integer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2232
bun fullcheck 2232
```
