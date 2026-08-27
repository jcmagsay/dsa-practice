# 1177. Can Make Palindrome from Substring

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/can-make-palindrome-from-substring/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string s and array queries where queries[i] = [lefti, righti, ki]. We may
rearrange the substring s[lefti...righti] for each query and then choose up to ki of them
to replace with any lowercase English letter.

If the substring is possible to be a palindrome string after the operations above, the
result of the query is true. Otherwise, the result is false.

Return a boolean array answer where answer[i] is the result of the ith query queries[i].

Note that each letter is counted individually for replacement, so if, for example
s[lefti...righti] = "aaa", and ki = 2, we can only replace two of the letters. Also, note
that no query modifies the initial string s.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1177
bun fullcheck 1177
```
