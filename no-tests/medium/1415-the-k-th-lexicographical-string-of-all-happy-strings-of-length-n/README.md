# 1415. The k-th Lexicographical String of All Happy Strings of Length n

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A happy string is a string that:

- consists only of letters of the set ['a', 'b', 'c'].
- s[i] != s[i + 1] for all values of i from 1 to s.length - 1 (string is 1-indexed).

For example, strings "abc", "ac", "b" and "abcbabcbcb" are all happy strings and strings "aa",
"baa" and "ababbc" are not happy strings.

Given two integers n and k, consider a list of all happy strings of length n sorted in
lexicographical order.

Return the kth string of this list or return an empty string if there are less than k happy
strings of length n.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1415
bun fullcheck 1415
```
