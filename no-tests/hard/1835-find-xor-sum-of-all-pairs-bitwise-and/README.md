# 1835. Find XOR Sum of All Pairs Bitwise AND

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The XOR sum of a list is the bitwise XOR of all its elements. If the list only contains one
element, then its XOR sum will be equal to this element.

- For example, the XOR sum of [1,2,3,4] is equal to 1 XOR 2 XOR 3 XOR 4 = 4, and the XOR
  sum of [3] is equal to 3.

You are given two 0-indexed arrays arr1 and arr2 that consist only of non-negative integers.

Consider the list containing the result of arr1[i] AND arr2[j] (bitwise AND) for every (i, j)
pair where 0 <= i < arr1.length and 0 <= j < arr2.length.

Return the XOR sum of the aforementioned list.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1835
bun fullcheck 1835
```
