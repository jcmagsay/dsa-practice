# 855. Exam Room

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/exam-room/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is an exam room with n seats in a single row labeled from 0 to n - 1.

When a student enters the room, they must sit in the seat that maximizes the distance to the
closest person. If there are multiple such seats, they sit in the seat with the lowest number.
If no one is in the room, then the student sits at seat number 0.

Design a class that simulates the mentioned exam room.

Implement the ExamRoom class:

- ExamRoom(int n) Initializes the object of the exam room with the number of the seats n.
- int seat() Returns the label of the seat at which the next student will set.
- void leave(int p) Indicates that the student sitting at seat p will leave the room. It is
  guaranteed that there will be a student sitting at seat p.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 855
bun fullcheck 855
```
