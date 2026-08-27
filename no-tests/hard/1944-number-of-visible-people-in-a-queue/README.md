# 1944. Number of Visible People in a Queue

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-visible-people-in-a-queue/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n people standing in a queue, and they numbered from 0 to n - 1 in left to right
order. You are given an array heights of distinct integers where heights[i] represents the
height of the ith person.

A person can see another person to their right in the queue if everybody in between is
shorter than both of them. More formally, the ith person can see the jth person
if i < j and min(heights[i], heights[j]) > max(heights[i+1], heights[i+2], ..., heights[j-1]).

Return an array answer of length n where answer[i] is the number of people the ith person
can see to their right in the queue.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1944
bun fullcheck 1944
```
