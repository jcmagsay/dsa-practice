# 1700. Number of Students Unable to Eat Lunch

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The school cafeteria offers circular and square sandwiches at lunch break, referred to by
numbers 0 and 1 respectively. All students stand in a queue. Each student either prefers
square or circular sandwiches.

The number of sandwiches in the cafeteria is equal to the number of students. The sandwiches
are placed in a stack. At each step:

- If the student at the front of the queue prefers the sandwich on the top of the stack, they
  will take it and leave the queue.
- Otherwise, they will leave it and go to the queue's end.

This continues until none of the queue students want to take the top sandwich and are thus
unable to eat.

You are given two integer arrays students and sandwiches where sandwiches[i] is the type of
the ith sandwich in the stack (i = 0 is the top of the stack) and students[j] is the
preference of the jth student in the initial queue (j = 0 is the front of the queue).
Return the number of students that are unable to eat.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1700
bun fullcheck 1700
```
