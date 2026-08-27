# 806. Number of Lines To Write String

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-lines-to-write-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s of lowercase English letters and an array widths denoting how many
pixels wide each lowercase English letter is. Specifically, widths[0] is the width of 'a',
widths[1] is the width of 'b', and so on.

You are trying to write s across several lines, where each line is no longer than 100 pixels.
Starting at the beginning of s, write as many letters on the first line such that the total
width does not exceed 100 pixels. Then, from where you stopped in s, continue writing as many
letters as you can on the second line. Continue this process until you have written all of s.

Return an array result of length 2 where:

- result[0] is the total number of lines.
- result[1] is the width of the last line in pixels.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 806
bun fullcheck 806
```
