# 895. Maximum Frequency Stack

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-frequency-stack/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a stack-like data structure to push elements to the stack and pop the most frequent
element from the stack.

Implement the FreqStack class:

- FreqStack() constructs an empty frequency stack.
- void push(int val) pushes an integer val onto the top of the stack.
- int pop() removes and returns the most frequent element in the stack.
  - If there is a tie for the most frequent element, the element closest to the stack's
    top is removed and returned.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 895
bun fullcheck 895
```
