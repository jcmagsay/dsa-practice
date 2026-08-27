# 249. Group Shifted Strings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/group-shifted-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Perform the following shift operations on a string:

- Right shift: Replace every letter with the successive letter of the English alphabet, where
  'z' is replaced by 'a'. For example, "abc" can be right-shifted to "bcd" or "xyz" can be
  right-shifted to "yza".
- Left shift: Replace every letter with the preceding letter of the English alphabet, where
  'a' is replaced by 'z'. For example, "bcd" can be left-shifted to "abc" or "yza" can be
  left-shifted to "xyz".

We can keep shifting the string in both directions to form an endless shifting sequence.

- For example, shift "abc" to form the sequence: ... <-> "abc" <-> "bcd" <-> ... <-> "xyz"
  <-> "yza" <-> .... <-> "zab" <-> "abc" <-> ...

You are given an array of strings strings, group together all strings[i] that belong to the same
shifting sequence. You may return the answer in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 249
bun fullcheck 249
```
