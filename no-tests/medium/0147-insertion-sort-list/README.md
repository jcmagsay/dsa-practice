# 147. Insertion Sort List

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/insertion-sort-list/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the head of a singly linked list, sort the list using insertion sort, and
return the sorted list's head.

The steps of the insertion sort algorithm:

- Insertion sort iterates, consuming one input element each repetition and growing
  a sorted output list.
- At each iteration, insertion sort removes one element from the input data, finds
  the location it belongs within the sorted list and inserts it there.
- It repeats until no input elements remain.

The following is a graphical example of the insertion sort algorithm. The partially
sorted list (black) initially contains only the first element in the list. One
element (red) is removed from the input data and inserted in-place into the sorted
list with each iteration.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 147
bun fullcheck 147
```
