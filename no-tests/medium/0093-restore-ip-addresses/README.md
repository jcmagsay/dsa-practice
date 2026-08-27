# 93. Restore IP Addresses

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/restore-ip-addresses/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A valid IP address consists of exactly four integers separated by single
dots. Each integer is between 0 and 255 (inclusive) and cannot have
leading zeros.

For example, "0.1.2.201" and "192.168.1.1" are valid IP addresses, but
"0.011.255.245", "192.168.1.312" and "192.168@1.1" are invalid IP addresses.

Given a string s containing only digits, return all possible valid IP
addresses that can be formed by inserting dots into s. You are not allowed
to reorder or remove any digits in s. You may return the valid IP addresses
in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 93
bun fullcheck 93
```
