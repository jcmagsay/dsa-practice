# 2753. Count Houses in a Circular Street II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-houses-in-a-circular-street-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an object street of class Street that represents a circular street and a positive
integer k which represents a maximum bound for the number of houses in that street (in other
words, the number of houses is less than or equal to k). Houses' doors could be open or closed
initially (at least one is open).

Initially, you are standing in front of a door to a house on this street. Your task is to count
the number of houses in the street.

The class Street contains the following functions which may help you:

- void closeDoor(): Close the door of the house you are in front of.
- boolean isDoorOpen(): Returns true if the door of the current house is open and false
  otherwise.
- void moveRight(): Move to the right house.

Note that by circular street, we mean if you number the houses from 1 to n, then the right house
of housei is housei+1 for i < n, and the right house of housen is house1.

Return ans which represents the number of houses on this street.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2753
bun fullcheck 2753
```
