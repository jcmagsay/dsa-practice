# 703. Kth Largest Element in a Stream

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/kth-largest-element-in-a-stream/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are part of a university admissions office and need to keep track of the kth highest test
score from applicants in real-time. This helps to determine cut-off marks for interviews and
admissions dynamically as new applicants submit their scores.

You are tasked to implement a class which, for a given integer k, maintains a stream of test
scores and continuously returns the kth highest test score after a new score has been submitted.
More specifically, we are looking for the kth highest score in the sorted list of all scores.

Implement the KthLargest class:

- KthLargest(int k, int[] nums) Initializes the object with the integer k and the stream of
  test scores nums.
- int add(int val) Adds a new test score val to the stream and returns the element representing
  the kth largest element in the pool of test scores so far.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 703
bun fullcheck 703
```
