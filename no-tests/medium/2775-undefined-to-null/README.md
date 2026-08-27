# 2775. Undefined to Null

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/undefined-to-null/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a deeply nested object or array obj, return the object obj with any undefined
values replaced by null.

undefined values are handled differently than null values when objects are converted
to a JSON string using JSON.stringify(). This function helps ensure serialized data
is free of unexpected errors.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2775
bun fullcheck 2775
```
