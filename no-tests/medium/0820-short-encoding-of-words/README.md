# 820. Short Encoding of Words

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/short-encoding-of-words/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A valid encoding of an array of words is any reference string s and array of indices
such that:

- words.length == indices.length
- The reference string s ends with the '#' character.
- For each index indices[i], the substring of s starting from indices[i] and up to
  (but not including) the next '#' character is equal to words[i].

Given an array of words, return the length of the shortest reference string s possible
of any valid encoding of words.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 820
bun fullcheck 820
```
