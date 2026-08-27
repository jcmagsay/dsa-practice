# 893. Groups of Special-Equivalent Strings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/groups-of-special-equivalent-strings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of strings of the same length words.

In one move, you can swap any two even indexed characters or any two odd indexed characters of
a string words[i].

Two strings words[i] and words[j] are special-equivalent if after any number of moves,
words[i] == words[j].

- For example, words[i] = "zzxy" and words[j] = "xyzz" are special-equivalent because we may
  make the moves "zzxy" -> "xzzy" -> "xyzz".

A group of special-equivalent strings from words is a non-empty subset of words such that:

- Every pair of strings in the group are special equivalent, and
- The group is the largest size possible (i.e., there is not a string words[i] not in the
  group such that words[i] is special-equivalent to every string in the group).

Return the number of groups of special-equivalent strings from words.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 893
bun fullcheck 893
```
