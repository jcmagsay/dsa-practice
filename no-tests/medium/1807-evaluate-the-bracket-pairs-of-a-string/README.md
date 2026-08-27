# 1807. Evaluate the Bracket Pairs of a String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s that contains some bracket pairs, with each pair containing
a non-empty key.

- For example, in the string "(name)is(age)yearsold", there are two bracket pairs that contain
  the keys "name" and "age".

You know the values of a wide range of keys. This is represented by a 2D string array knowledge
where each knowledge[i] = [keyi, valuei] indicates that key keyi has a value of valuei.

You are tasked to evaluate all of the bracket pairs. When you evaluate a bracket pair that
contains some key keyi, you will:

- Replace keyi and the bracket pair with the key's corresponding valuei.
- If you do not know the value of the key, you will replace keyi and the bracket pair with a
  question mark "?" (without the quotation marks).

Each key will appear at most once in your knowledge. There will not be any nested brackets in s.

Return the resulting string after evaluating all of the bracket pairs.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1807
bun fullcheck 1807
```
