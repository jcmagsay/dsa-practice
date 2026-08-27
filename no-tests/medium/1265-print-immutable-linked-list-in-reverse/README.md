# 1265. Print Immutable Linked List in Reverse

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/print-immutable-linked-list-in-reverse/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an immutable linked list, print out all values of each node in reverse
with the help of the following interface:

- ImmutableListNode: An interface of immutable linked list, you are given the head of the list.

You need to use the following functions to access the linked list (you can't access the
ImmutableListNode directly):

- ImmutableListNode.printValue(): Print value of the current node.
- ImmutableListNode.getNext(): Return the next node.

The input is only given to initialize the linked list internally. You must solve this problem
without modifying the linked list. In other words, you must operate the linked list using
only the mentioned APIs.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1265
bun fullcheck 1265
```
