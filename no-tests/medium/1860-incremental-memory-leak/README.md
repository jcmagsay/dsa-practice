# 1860. Incremental Memory Leak

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/incremental-memory-leak/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers memory1 and memory2 representing the available memory in bits on
two memory sticks. There is currently a faulty program running that consumes an increasing
amount of memory every second.

At the ith second (starting from 1), i bits of memory are allocated to the stick with more
available memory (or from the first memory stick if both have the same available memory).
If neither stick has at least i bits of available memory, the program crashes.

Return an array containing [crashTime, memory1crash, memory2crash], where crashTime is the
time (in seconds) when the program crashed and memory1crash and memory2crash are the
available bits of memory in the first and second sticks respectively.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1860
bun fullcheck 1860
```
