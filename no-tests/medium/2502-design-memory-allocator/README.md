# 2502. Design Memory Allocator

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-memory-allocator/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n representing the size of a 0-indexed memory array. All memory
units are initially free.

You have a memory allocator with the following functionalities:

1. Allocate a block of size consecutive free memory units and assign it the id mID.
2. Free all memory units with the given id mID.

Note that:

- Multiple blocks can be allocated to the same mID.
- You should free all the memory units with mID, even if they were allocated in different blocks.

Implement the Allocator class:

- Allocator(int n) Initializes an Allocator object with a memory array of size n.
- int allocate(int size, int mID) Find the leftmost block of size consecutive free memory units
  and allocate it with the id mID. Return the block's first index. If such a block does not
  exist, return -1.
- int freeMemory(int mID) Free all memory units with the id mID. Return the number of memory
  units you have freed.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2502
bun fullcheck 2502
```
