# 1948. Delete Duplicate Folders in System

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/delete-duplicate-folders-in-system/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Due to a bug, there are many duplicate folders in a file system. You are given a 2D array
paths, where paths[i] is an array representing an absolute path to the ith folder in the
file system.

- For example, ["one", "two", "three"] represents the path "/one/two/three".

Two folders (not necessarily on the same level) are identical if they contain the same
non-empty set of identical subfolders and underlying subfolder structure. The folders do
not need to be at the root level to be identical. If two or more folders are identical,
then mark the folders as well as all their subfolders.

- For example, folders "/a" and "/b" in the file structure below are identical. They (as
  well as their subfolders) should all be marked:
  - /a
  - /a/x
  - /a/x/y
  - /a/z
  - /b
  - /b/x
  - /b/x/y
  - /b/z
- However, if the file structure also included the path "/b/w", then the folders "/a" and "/b"
  would not be identical. Note that "/a/x" and "/b/x" would still be considered identical
  even with the added folder.

Once all the identical folders and their subfolders have been marked, the file system will delete
all of them. The file system only runs the deletion once, so any folders that become identical
after the initial deletion are not deleted.

Return the 2D array ans containing the paths of the remaining folders after deleting all the
marked folders. The paths may be returned in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1948
bun fullcheck 1948
```
