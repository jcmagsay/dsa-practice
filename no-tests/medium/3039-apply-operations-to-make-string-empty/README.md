# 3039. Apply Operations to Make String Empty

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/apply-operations-to-make-string-empty/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s.

Consider performing the following operation until s becomes empty:

- For every alphabet character from 'a' to 'z', remove the first occurrence of that
  character in s (if it exists).

For example, let initially s = "aabcbbca". We do the following operations:

- Remove the underlined characters s = "aabcbbca". The resulting string is s = "abbca".
- Remove the underlined characters s = "abbca". The resulting string is s = "ba".
- Remove the underlined characters s = "ba". The resulting string is s = "".

Return the value of the string s right before applying the last operation. In the
example above, answer is "ba".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3039
bun fullcheck 3039
```
