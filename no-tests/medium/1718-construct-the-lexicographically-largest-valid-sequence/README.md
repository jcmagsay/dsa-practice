# 1718. Construct the Lexicographically Largest Valid Sequence

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer n, find a sequence that satisfies all of the following:

- The integer 1 occurs once in the sequence.
- Each integer between 2 and n occurs twice in the sequence.
- For every integer i between 2 and n, the distance between the two occurrences of i is
  exactly i.

The distance between two numbers on the sequence, a[i] and a[j], is the absolute difference
of their indices, |j - i|.

Return the lexicographically largest sequence. It is guaranteed that under the given
constraints, there is always a solution.

A sequence a is lexicographically larger than a sequence b (of the same length) if in the first
position where a and b differ, sequence a has a number greater than the corresponding number in
b. For example, [0,1,9,0] is lexicographically larger than [0,1,5,6] because the first position
they differ is at the third number, and 9 is greater than 5.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1718
bun fullcheck 1718
```
