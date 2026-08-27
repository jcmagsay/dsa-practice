# 955. Delete Columns to Make Sorted II

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of n strings strs, all of the same length.

We may choose any deletion indices, and we delete all the characters in those indices
for each string.

For example, if we have strs = ["abcdef","uvwxyz"] and deletion indices {0, 2, 3}, then
the final array after deletions is ["bef", "vyz"].

Suppose we chose a set of deletion indices answer such that after deletions, the final
array has its elements in lexicographic order (i.e., strs[0] <= strs[1] <= strs[2]
<= ... <= strs[n - 1]). Return the minimum possible value of answer.length.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 955
bun fullcheck 955
```
