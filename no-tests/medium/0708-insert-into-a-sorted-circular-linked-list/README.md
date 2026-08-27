# 708. Insert into a Sorted Circular Linked List

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a Circular Linked List node, which is sorted in non-descending order, write a
function to insert a value insertVal into the list such that it remains a sorted
circular list. The given node can be a reference to any single node in the list and
may not necessarily be the smallest value in the circular list.

If there are multiple suitable places for insertion, you may choose any place to
insert the new value. After the insertion, the circular list should remain sorted.

If the list is empty (i.e., the given node is null), you should create a new single
circular list and return the reference to that single node. Otherwise, you should
return the originally given node.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 708
bun fullcheck 708
```
