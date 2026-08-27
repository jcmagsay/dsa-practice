# 1181. Before and After Puzzle

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/before-and-after-puzzle/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a list of phrases, generate a list of Before and After puzzles.

A phrase is a string that consists of lowercase English letters and spaces only. No
space appears in the start or the end of a phrase. There are no consecutive spaces
in a phrase.

Before and After puzzles are phrases that are formed by merging two phrases where the
last word of the first phrase is the same as the first word of the second phrase.

Return the Before and After puzzles that can be formed by every two phrases phrases[i]
and phrases[j] where i != j. Note that the order of matching two phrases matters, we
want to consider both orders.

You should return a list of distinct strings sorted lexicographically.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1181
bun fullcheck 1181
```
