# 725. Split Linked List in Parts

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/split-linked-list-in-parts/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the head of a singly linked list and an integer k, split the linked list into k
consecutive linked list parts.

The length of each part should be as equal as possible: no two parts should have a size
differing by more than one. This may lead to some parts being null.

The parts should be in the order of occurrence in the input list, and parts occurring
earlier should always have a size greater than or equal to parts occurring later.

Return an array of the k parts.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 725
bun fullcheck 725
```
