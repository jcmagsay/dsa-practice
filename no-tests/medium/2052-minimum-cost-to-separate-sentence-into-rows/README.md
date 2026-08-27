# 2052. Minimum Cost to Separate Sentence Into Rows

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string sentence containing words separated by spaces, and an integer k.
Your task is to separate sentence into rows where the number of characters in each row
is at most k. You may assume that sentence does not begin or end with a space, and the
words in sentence are separated by a single space.

You can split sentence into rows by inserting line breaks between words in sentence.
A word cannot be split between two rows. Each word must be used exactly once, and the
word order cannot be rearranged. Adjacent words in a row should be separated by a single
space, and rows should not begin or end with spaces.

The cost of a row with length n is (k - n)2, and the total cost is the sum of the costs
for all rows except the last one.

- For example if sentence = "i love leetcode" and k = 12:
  - Separating sentence into "i", "love", and "leetcode" has a cost
    of (12 - 1)2 + (12 - 4)2 = 185.
  - Separating sentence into "i love", and "leetcode" has a cost of (12 - 6)2 = 36.
  - Separating sentence into "i", and "love leetcode" is not possible because the
    length of "love leetcode" is greater than k.

Return the minimum possible total cost of separating sentence into rows.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2052
bun fullcheck 2052
```
