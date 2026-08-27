# 639. Decode Ways II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/decode-ways-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A message containing letters from A-Z can be encoded into numbers using the following mapping:

- 'A' -> "1"
- 'B' -> "2"
- 'Z' -> "26"

To decode an encoded message, all the digits must be grouped then mapped back into letters using
the reverse of the mapping above (there may be multiple ways). For example, "11106" can be mapped
into:

- "AAJF" with the grouping (1 1 10 6)
- "KJF" with the grouping (11 10 6)

Note that the grouping (1 11 06) is invalid because "06" cannot be mapped into 'F' since "6" is
different from "06".

In addition to the mapping above, an encoded message may contain the '_' character, which can
represent any digit from '1' to '9' ('0' is excluded). For example, the encoded message "1_"
may represent any of the encoded messages "11", "12", "13", "14", "15", "16", "17", "18", or
"19". Decoding "1*" is equivalent to decoding any of the encoded messages it can represent.

Given a string s consisting of digits and '*' characters, return the number of ways to decode it.

Since the answer may be very large, return it modulo 109 + 7.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 639
bun fullcheck 639
```
