# 745. Prefix and Suffix Search

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/prefix-and-suffix-search/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a special dictionary that searches the words in it by a prefix and a suffix.

Implement the WordFilter class:

- WordFilter(string[] words) Initializes the object with the words in the dictionary.
- f(string pref, string suff) Returns the index of the word in the dictionary, which
  has the prefix pref and the suffix suff. If there is more than one valid index,
  return the largest of them. If there is no such word in the dictionary, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 745
bun fullcheck 745
```
