# 430. Flatten a Multilevel Doubly Linked List

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a doubly linked list, which contains nodes that have a next pointer, a previous
pointer, and an additional child pointer. This child pointer may or may not point to a separate
doubly linked list, also containing these special nodes. These child lists may have one or more
children of their own, and so on, to produce a multilevel data structure as shown in the example
below.

Given the head of the first level of the list, flatten the list so that all the nodes appear in
a single-level, doubly linked list. Let curr be a node with a child list. The nodes in the child
list should appear after curr and before curr.next in the flattened list.

Return the head of the flattened list. The nodes in the list must have all of their child
pointers set to null.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 430
bun fullcheck 430
```
