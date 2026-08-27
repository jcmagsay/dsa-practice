# 1087. Brace Expansion

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/brace-expansion/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s representing a list of words. Each letter in the word has
one or more options.

- If there is one option, the letter is represented as is.
- If there is more than one option, then curly braces delimit the options.
  For example, "{a,b,c}" represents options ["a", "b", "c"].

For example, if s = "a{b,c}", the first character is always 'a', but the second
character can be 'b' or 'c'. The original list is ["ab", "ac"].

Return all words that can be formed in this manner, sorted in lexicographical order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1087
bun fullcheck 1087
```
