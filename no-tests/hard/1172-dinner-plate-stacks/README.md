# 1172. Dinner Plate Stacks

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/dinner-plate-stacks/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have an infinite number of stacks arranged in a row and numbered (left to right) from 0,
each of the stacks has the same maximum capacity.

Implement the DinnerPlates class:

- DinnerPlates(int capacity) Initializes the object with the maximum capacity of the stacks
  capacity.
- void push(int val) Pushes the given integer val into the leftmost stack with a size less
  than capacity.
- int pop() Returns the value at the top of the rightmost non-empty stack and removes it
  from that stack, and returns -1 if all the stacks are empty.
- int popAtStack(int index) Returns the value at the top of the stack with the given index
  index and removes it from that stack or returns -1 if the stack with that given index is empty.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1172
bun fullcheck 1172
```
