# 2512. Reward Top K Students

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/reward-top-k-students/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two string arrays positive_feedback and negative_feedback, containing the words
denoting positive and negative feedback, respectively. Note that no word is both positive and
negative.

Initially every student has 0 points. Each positive word in a feedback report increases the
points of a student by 3, whereas each negative word decreases the points by 1.

You are given n feedback reports, represented by a 0-indexed string array report and a
0-indexed integer array student_id, where student_id[i] represents the ID of the student
who has received the feedback report report[i]. The ID of each student is unique.

Given an integer k, return the top k students after ranking them in non-increasing order
by their points. In case more than one student has the same points, the one with the lower
ID ranks higher.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2512
bun fullcheck 2512
```
