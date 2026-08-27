# 1966. Binary Searchable Numbers in an Unsorted Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Consider a function that implements an algorithm similar to Binary Search. The function has
two input parameters: sequence is a sequence of integers, and target is an integer value.
The purpose of the function is to find if the target exists in the sequence.

The pseudocode of the function is as follows:

func(sequence, target)
while sequence is not empty
randomly choose an element from sequence as the pivot
if pivot = target, return true
else if pivot < target, remove pivot and all elements to its left from the sequence
else, remove pivot and all elements to its right from the sequence
end while
return false

When the sequence is sorted, the function works correctly for all values. When the sequence
is not sorted, the function does not work for all values, but may still work for some values.

Given an integer array nums, representing the sequence, that contains unique numbers and may
or may not be sorted, return the number of values that are guaranteed to be found using the
function, for every possible pivot selection.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1966
bun fullcheck 1966
```
