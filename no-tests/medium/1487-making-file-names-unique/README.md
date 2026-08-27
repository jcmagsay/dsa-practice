# 1487. Making File Names Unique

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/making-file-names-unique/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of strings names of size n. You will create n folders in your file system such
that, at the ith minute, you will create a folder with the name names[i].

Since two files cannot have the same name, if you enter a folder name that was previously used,
the system will have a suffix addition to its name in the form of (k), where, k is the smallest
positive integer such that the obtained name remains unique.

Return an array of strings of length n where ans[i] is the actual name the system will assign
to the ith folder when you create it.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1487
bun fullcheck 1487
```
