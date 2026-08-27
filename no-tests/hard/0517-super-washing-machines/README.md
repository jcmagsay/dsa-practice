# 517. Super Washing Machines

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/super-washing-machines/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n super washing machines on a line. Initially, each washing machine has some
dresses or is empty.

For each move, you could choose any m (1 <= m <= n) washing machines, and pass one dress
of each washing machine to one of its adjacent washing machines at the same time.

Given an integer array machines representing the number of dresses in each washing machine
from left to right on the line, return the minimum number of moves to make all the washing
machines have the same number of dresses. If it is not possible to do it, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 517
bun fullcheck 517
```
