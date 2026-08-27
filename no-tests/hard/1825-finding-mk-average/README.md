# 1825. Finding MK Average

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/finding-mk-average/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers, m and k, and a stream of integers. You are tasked to implement a data
structure that calculates the MKAverage for the stream.

The MKAverage can be calculated using these steps:

- If the number of the elements in the stream is less than m you should consider the MKAverage to
  be -1. Otherwise, copy the last m elements of the stream to a separate container.
- Remove the smallest k elements and the largest k elements from the container.
- Calculate the average value for the rest of the elements rounded down to the nearest integer.

Implement the MKAverage class:

- MKAverage(int m, int k) Initializes the MKAverage object with an empty stream and the two
  integers m and k.
- void addElement(int num) Inserts a new element num into the stream.
- int calculateMKAverage() Calculates and returns the MKAverage for the current stream rounded
  down to the nearest integer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1825
bun fullcheck 1825
```
