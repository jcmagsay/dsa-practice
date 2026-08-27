# 1206. Design Skiplist

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/design-skiplist/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a Skiplist without using any built-in libraries.

A skiplist is a data structure that takes O(log(n)) time to add, erase and search. Comparing with
treap and red-black tree which has the same function and performance, the code length of Skiplist
can be comparatively short and the idea behind Skiplists is just simple linked lists.

For example, we have a Skiplist containing [30,40,50,60,70,90] and we want to add 80 and 45 into
it. The Skiplist works this way:

You can see there are many layers in the Skiplist. Each layer is a sorted linked list. With the
help of the top layers, add, erase and search can be faster than O(n). It can be proven that the
average time complexity for each operation is O(log(n)) and space complexity is O(n).

See more about Skiplist: https://en.wikipedia.org/wiki/Skip_list
Implement the Skiplist class:

- Skiplist() Initializes the object of the skiplist.
- bool search(int target) Returns true if the integer target exists in the Skiplist or false
  otherwise.
- void add(int num) Inserts the value num into the SkipList.
- bool erase(int num) Removes the value num from the Skiplist and returns true. If num does not
  exist in the Skiplist, do nothing and return false. If there exist multiple num values,
  removing any one of them is fine.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1206
bun fullcheck 1206
```
