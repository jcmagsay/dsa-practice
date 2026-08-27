# 3167. Better Compression of String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/better-compression-of-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string compressed representing a compressed version of a string. The format
is a character followed by its frequency. For example, "a3b1a1c2" is a compressed version
of the string "aaabacc".

We seek a better compression with the following conditions:

1. Each character should appear only once in the compressed version.
2. The characters should be in alphabetical order.

Return the better compression of compressed.

Note: In the better version of compression, the order of letters may change, which is acceptable.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3167
bun fullcheck 3167
```
