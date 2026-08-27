# 1166. Design File System

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-file-system/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are asked to design a file system that allows you to create new paths and associate
them with different values.

The format of a path is one or more concatenated strings of the form: / followed by one
or more lowercase English letters. For example, "/leetcode" and "/leetcode/problems" are
valid paths while an empty string "" and "/" are not.

Implement the FileSystem class:

- bool createPath(string path, int value) Creates a new path and associates a value to it
  if possible and returns true. Returns false if the path already exists or its parent path
  doesn't exist.
- int get(string path) Returns the value associated with path or returns -1 if the path
  doesn't exist.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1166
bun fullcheck 1166
```
