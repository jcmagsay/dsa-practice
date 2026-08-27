# 1199. Minimum Time to Build Blocks

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-build-blocks/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a list of blocks, where blocks[i] = t means that the i-th block needs
t units of time to be built. A block can only be built by exactly one worker.

A worker can either split into two workers (number of workers increases by one) or
build a block then go home. Both decisions cost some time.

The time cost of spliting one worker into two workers is given as an integer split.
Note that if two workers split at the same time, they split in parallel so the cost
would be split.

Output the minimum time needed to build all blocks.

Initially, there is only one worker.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1199
bun fullcheck 1199
```
