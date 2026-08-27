# 2288. Apply Discount to Prices

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/apply-discount-to-prices/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A sentence is a string of single-space separated words where each word can contain digits,
lowercase letters, and the dollar sign '$'. A word represents a price if it is a sequence
of digits preceded by a dollar sign.

- For example, "$100", "$23", and "$6" represent prices while "100", "$", and "$1e5" do not.

You are given a string sentence representing a sentence and an integer discount. For each
word representing a price, apply a discount of discount% on the price and update the word
in the sentence. All updated prices should be represented with exactly two decimal places.

Return a string representing the modified sentence.

Note that all prices will contain at most 10 digits.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2288
bun fullcheck 2288
```
