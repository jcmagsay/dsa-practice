# 1694. Reformat Phone Number

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/reformat-phone-number/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a phone number as a string number. number consists of digits, spaces ' ',
and/or dashes '-'.

You would like to reformat the phone number in a certain manner. Firstly, remove all spaces
and dashes. Then, group the digits from left to right into blocks of length 3 until there
are 4 or fewer digits. The final digits are then grouped as follows:

- 2 digits: A single block of length 2.
- 3 digits: A single block of length 3.
- 4 digits: Two blocks of length 2 each.

The blocks are then joined by dashes. Notice that the reformatting process should never produce
any blocks of length 1 and produce at most two blocks of length 2.

Return the phone number after formatting.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1694
bun fullcheck 1694
```
