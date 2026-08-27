# 582. Kill Process

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/kill-process/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n processes forming a rooted tree structure. You are given two integer arrays pid
and ppid, where pid[i] is the ID of the ith process and ppid[i] is the ID of the ith process's
parent process.

Each process has only one parent process but may have multiple children processes. Only one
process has ppid[i] = 0, which means this process has no parent process (the root of the tree).

When a process is killed, all of its children processes will also be killed.

Given an integer kill representing the ID of a process you want to kill, return a list of the
IDs of the processes that will be killed. You may return the answer in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 582
bun fullcheck 582
```
