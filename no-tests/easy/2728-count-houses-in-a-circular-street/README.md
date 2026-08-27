# 2728. Count Houses in a Circular Street

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/count-houses-in-a-circular-street/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an object street of class Street that represents a circular street and a positive
integer k which represents a maximum bound for the number of houses in that street (in other
words, the number of houses is less than or equal to k). Houses' doors could be open or closed
initially.

Initially, you are standing in front of a door to a house on this street. Your task is to count
the number of houses in the street.

The class Street contains the following functions which may help you:

- void openDoor(): Open the door of the house you are in front of.
- void closeDoor(): Close the door of the house you are in front of.
- boolean isDoorOpen(): Returns true if the door of the current house is open and false
  otherwise.
- void moveRight(): Move to the right house.
- void moveLeft(): Move to the left house.

Return ans which represents the number of houses on this street.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2728
bun fullcheck 2728
```
