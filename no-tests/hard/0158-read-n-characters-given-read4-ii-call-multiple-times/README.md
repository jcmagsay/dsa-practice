# 158. Read N Characters Given read4 II - Call Multiple Times

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a file and assume that you can only read the file using a given method read4, implement
a method read to read n characters. Your method read may be called multiple times.

Method read4:

- The API read4 reads four consecutive characters from file, then writes those characters into
  the buffer array buf4.

The return value is the number of actual characters read.

Note that read4() has its own file pointer, much like FILE *fp in C.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 158
bun fullcheck 158
```
