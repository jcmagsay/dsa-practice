# 2349. Design a Number Container System

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-a-number-container-system/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a number container system that can do the following:

- Insert or Replace a number at the given index in the system.
- Return the smallest index for the given number in the system.

Implement the NumberContainers class:

- NumberContainers() Initializes the number container system.
- void change(int index, int number) Fills the container at index with the number.
  If there is already a number at that index, replace it.
- int find(int number) Returns the smallest index for the given number, or -1 if
  there is no index that is filled by number in the system.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2349
bun fullcheck 2349
```
