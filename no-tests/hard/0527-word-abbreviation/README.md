# 527. Word Abbreviation

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/word-abbreviation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of distinct strings words, return the minimal possible abbreviations for
every word.

The following are the rules for a string abbreviation:

1. The initial abbreviation for each word is: the first character, then the number of
   characters in between, followed by the last character.
2. If more than one word shares the same abbreviation, then perform the following operation:
   - Increase the prefix (characters in the first part) of each of their abbreviations by 1.
     - For example, say you start with the words ["abcdef","abndef"] both initially abbreviated
       as "a4f". Then, a sequence of operations would be
       ["a4f","a4f"] -> ["ab3f","ab3f"] -> ["abc2f","abn2f"].

- This operation is repeated until every abbreviation is unique.

3. At the end, if an abbreviation did not make a word shorter, then keep it as the original word.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 527
bun fullcheck 527
```
