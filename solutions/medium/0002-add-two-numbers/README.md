# 2. Add Two Numbers

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/add-two-numbers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two non-empty linked lists representing two non-negative integers.

The digits are stored in reverse order, and each of their nodes contains a single digit.
Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.

## Input constraints

- Each list contains `1..100` nodes.
- `0 <= Node.val <= 9`
- Numbers have no leading zero except zero itself.

## Examples

### Obvious cases

**adds equal-length lists**

- Input arguments: `[{"val":2,"next":{"val":4,"next":{"val":3,"next":null}}},{"val":5,"next":{"val":6,"next":{"val":4,"next":null}}}]`
- Expected: `{"val":7,"next":{"val":0,"next":{"val":8,"next":null}}}`

**Why this is correct:** The lists store digits in reverse order: `[2,4,3] -> 342` and `[5,6,4] -> 465`. Their sum is `342 + 465 = 807`, whose reversed digits are `[7,0,8]`.

### Edge and outlier cases

**carries through digits**

- Input arguments: `[{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":null}}}}}}},{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":null}}}}]`
- Expected: `{"val":8,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":0,"next":{"val":0,"next":{"val":0,"next":{"val":1,"next":null}}}}}}}}`

**Why this is correct:** The lists store digits in reverse order: `[9,9,9,9,9,9,9] -> 9999999` and `[9,9,9,9] -> 9999`. Their sum is `9999999 + 9999 = 10009998`, whose reversed digits are `[8,9,9,9,0,0,0,1]`.

**zero plus zero**

- Input arguments: `[{"val":0,"next":null},{"val":0,"next":null}]`
- Expected: `{"val":0,"next":null}`

**Why this is correct:** The lists store digits in reverse order: `[0] -> 0` and `[0] -> 0`. Their sum is `0 + 0 = 0`, whose reversed digits are `[0]`.

**different lengths**

- Input arguments: `[{"val":2,"next":{"val":4,"next":null}},{"val":5,"next":null}]`
- Expected: `{"val":7,"next":{"val":4,"next":null}}`

**Why this is correct:** The lists store digits in reverse order: `[2,4] -> 42` and `[5] -> 5`. Their sum is `42 + 5 = 47`, whose reversed digits are `[7,4]`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2
bun fullcheck 2
```
