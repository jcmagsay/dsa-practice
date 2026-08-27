# 2674. Split a Circular Linked List

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/split-a-circular-linked-list/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a circular linked list list of positive integers, your task is to split it into 2 circular
linked lists so that the first one contains the first half of the nodes in list (exactly
ceil(list.length / 2) nodes) in the same order they appeared in list, and the second one contains
the rest of the nodes in list in the same order they appeared in list.

Return an array answer of length 2 in which the first element is a circular linked list
representing the first half and the second element is a circular linked list representing the
second half.

A circular linked list is a normal linked list with the only difference being that the last
node's next node, is the first node.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2674
bun fullcheck 2674
```
