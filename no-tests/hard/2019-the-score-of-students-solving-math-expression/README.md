# 2019. The Score of Students Solving Math Expression

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/the-score-of-students-solving-math-expression/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s that contains digits 0-9, addition symbols '+', and multiplication
symbols '*' only, representing a valid math expression of single digit numbers (e.g., 3+5*2).
This expression was given to n elementary school students. The students were instructed to
get the answer of the expression by following this order of operations:

1. Compute multiplication, reading from left to right; Then,
2. Compute addition, reading from left to right.

You are given an integer array answers of length n, which are the submitted answers of the
students in no particular order. You are asked to grade the answers, by following these rules:

- If an answer equals the correct answer of the expression, this student will be rewarded
  5 points;
- Otherwise, if the answer could be interpreted as if the student applied the operators in
  the wrong order but had correct arithmetic, this student will be rewarded 2 points;
- Otherwise, this student will be rewarded 0 points.

Return the sum of the points of the students.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2019
bun fullcheck 2019
```
