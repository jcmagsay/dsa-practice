# 406. Queue Reconstruction by Height

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/queue-reconstruction-by-height/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of people, people, which are the attributes of some people in a queue
(not necessarily in order). Each people[i] = [hi, ki] represents the ith person of height
hi with exactly ki other people in front who have a height greater than or equal to hi.

Reconstruct and return the queue that is represented by the input array people. The returned
queue should be formatted as an array queue, where queue[j] = [hj, kj] is the attributes of
the jth person in the queue (queue[0] is the person at the front of the queue).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 406
bun fullcheck 406
```
