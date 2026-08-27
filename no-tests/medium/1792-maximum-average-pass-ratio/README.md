# 1792. Maximum Average Pass Ratio

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximum-average-pass-ratio/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a school that has classes of students and each class will be having a final exam.
You are given a 2D integer array classes, where classes[i] = [passi, totali]. You know
beforehand that in the ith class, there are totali total students, but only passi number
of students will pass the exam.

You are also given an integer extraStudents. There are another extraStudents brilliant
students that are guaranteed to pass the exam of any class they are assigned to. You want
to assign each of the extraStudents students to a class in a way that maximizes the average
pass ratio across all the classes.

The pass ratio of a class is equal to the number of students of the class that will pass
the exam divided by the total number of students of the class. The average pass ratio is
the sum of pass ratios of all the classes divided by the number of the classes.

Return the maximum possible average pass ratio after assigning the extraStudents students.
Answers within 10-5 of the actual answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1792
bun fullcheck 1792
```
