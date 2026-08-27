# 3481. Apply Substitutions

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/apply-substitutions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a replacements mapping and a text string that may contain placeholders
formatted as %var%, where each var corresponds to a key in the replacements mapping.
Each replacement value may itself contain one or more such placeholders. Each placeholder
is replaced by the value associated with its corresponding replacement key.

Return the fully substituted text string which does not contain any placeholders.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3481
bun fullcheck 3481
```
