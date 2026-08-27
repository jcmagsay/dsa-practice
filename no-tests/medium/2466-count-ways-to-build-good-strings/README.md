# 2466. Count Ways To Build Good Strings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-ways-to-build-good-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the integers zero, one, low, and high, we can construct a string by starting with an
empty string, and then at each step perform either of the following:

- Append the character '0' zero times.
- Append the character '1' one times.

This can be performed any number of times.

A good string is a string constructed by the above process having a length between low and
high (inclusive).

Return the number of different good strings that can be constructed satisfying these properties.
Since the answer can be large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2466
bun fullcheck 2466
```
