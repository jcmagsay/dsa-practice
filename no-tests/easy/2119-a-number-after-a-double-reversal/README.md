# 2119. A Number After a Double Reversal

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/a-number-after-a-double-reversal/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Reversing an integer means to reverse all its digits.

- For example, reversing 2021 gives 1202. Reversing 12300 gives 321 as the leading zeros
  are not retained.

Given an integer num, reverse num to get reversed1, then reverse reversed1 to get reversed2.
Return true if reversed2 equals num. Otherwise return false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2119
bun fullcheck 2119
```
