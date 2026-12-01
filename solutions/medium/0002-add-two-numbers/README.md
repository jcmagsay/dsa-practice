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

## Examples and test coverage

### Lite · core behavior

- **adds equal-length lists**
  - Input: `[{"val":2,"next":{"val":4,"next":{"val":3,"next":null}}},{"val":5,"next":{"val":6,"next":{"val":4,"next":null}}}]`
  - Expected: `{"val":7,"next":{"val":0,"next":{"val":8,"next":null}}}`
- **adds two short lists without carry**
  - Input: `[{"val":1,"next":{"val":2,"next":null}},{"val":3,"next":{"val":4,"next":null}}]`
  - Expected: `{"val":4,"next":{"val":6,"next":null}}`
- **adds zero to a digit**
  - Input: `[{"val":0,"next":null},{"val":7,"next":null}]`
  - Expected: `{"val":7,"next":null}`
- **creates a new digit from carry**
  - Input: `[{"val":5,"next":{"val":5,"next":null}},{"val":5,"next":{"val":5,"next":null}}]`
  - Expected: `{"val":0,"next":{"val":1,"next":{"val":1,"next":null}}}`
- **preserves a number when adding zero**
  - Input: `[{"val":1,"next":{"val":8,"next":null}},{"val":0,"next":null}]`
  - Expected: `{"val":1,"next":{"val":8,"next":null}}`

### Hard · edge and outlier behavior

- **carries through digits**
  - Input: `[{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":null}}}}}}},{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":null}}}}]`
  - Expected: `{"val":8,"next":{"val":9,"next":{"val":9,"next":{"val":9,"next":{"val":0,"next":{"val":0,"next":{"val":0,"next":{"val":1,"next":null}}}}}}}}`
- **zero plus zero**
  - Input: `[{"val":0,"next":null},{"val":0,"next":null}]`
  - Expected: `{"val":0,"next":null}`
- **different lengths**
  - Input: `[{"val":2,"next":{"val":4,"next":null}},{"val":5,"next":null}]`
  - Expected: `{"val":7,"next":{"val":4,"next":null}}`
- **single digits produce final carry**
  - Input: `[{"val":9,"next":null},{"val":1,"next":null}]`
  - Expected: `{"val":0,"next":{"val":1,"next":null}}`
- **carry propagates through longer second list**
  - Input: `[{"val":1,"next":null},{"val":9,"next":{"val":9,"next":{"val":9,"next":null}}}]`
  - Expected: `{"val":0,"next":{"val":0,"next":{"val":0,"next":{"val":1,"next":null}}}}`

### Performance · O(max(m,n))

- propagates carry through maximum list length (100 nodes)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 2
bun hard 2
bun perf 2
bun full 2
```
