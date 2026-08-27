# 676. Implement Magic Dictionary

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/implement-magic-dictionary/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a data structure that is initialized with a list of different words. Provided a string,
you should determine if you can change exactly one character in this string to match any word
in the data structure.

Implement the MagicDictionary class:

- MagicDictionary() Initializes the object.
- void buildDict(String[] dictionary) Sets the data structure with an array of distinct
  strings dictionary.
- bool search(String searchWord) Returns true if you can change exactly one character in
  searchWord to match any string in the data structure, otherwise returns false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 676
bun fullcheck 676
```
