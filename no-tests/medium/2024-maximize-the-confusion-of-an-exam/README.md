# 2024. Maximize the Confusion of an Exam

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A teacher is writing a test with n true/false questions, with 'T' denoting true and 'F' denoting
false. He wants to confuse the students by maximizing the number of consecutive questions with
the same answer (multiple trues or multiple falses in a row).

You are given a string answerKey, where answerKey[i] is the original answer to the ith question.
In addition, you are given an integer k, the maximum number of times you may perform the
following operation:

- Change the answer key for any question to 'T' or 'F' (i.e., set answerKey[i] to 'T' or 'F').

Return the maximum number of consecutive 'T's or 'F's in the answer key after performing the
operation at most k times.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2024
bun fullcheck 2024
```
