# 1233. Remove Sub-Folders from the Filesystem

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a list of folders, remove all sub-folders in those folders
and return in any order the folders after removing.

If a folder[i] is located within another folder[j], it is called
a sub-folder of it. The format of a path is one or more concatenated
strings of the form: / followed by one or more lowercase English
letters. For example, /leetcode and /leetcode/problems are valid
paths while an empty string and / are not.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1233
bun fullcheck 1233
```
