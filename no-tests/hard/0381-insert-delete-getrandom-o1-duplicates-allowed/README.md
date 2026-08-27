# 381. Insert Delete GetRandom O(1) - Duplicates allowed

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

RandomizedCollection is a data structure that contains a collection of numbers, possibly
duplicates (i.e., a multiset). It should support inserting and removing specific elements
and also reporting a random element.

Implement the RandomizedCollection class:

- RandomizedCollection() Initializes the empty RandomizedCollection object.
- bool insert(int val) Inserts an item val into the multiset, even if the item is already
  present. Returns true if the item is not present, false otherwise.
- bool remove(int val) Removes an item val from the multiset if present. Returns true if
  the item is present, false otherwise. Note that if val has multiple occurrences in the
  multiset, we only remove one of them.
- int getRandom() Returns a random element from the current multiset of elements. The
  probability of each element being returned is linearly related to the number of the same
  values the multiset contains.

You must implement the functions of the class such that each function works on average O(1)
time complexity.

Note: The test cases are generated such that getRandom will only be called if there is at
least one item in the RandomizedCollection.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 381
bun fullcheck 381
```
