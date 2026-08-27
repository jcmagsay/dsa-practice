# 2284. Sender With Largest Word Count

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sender-with-largest-word-count/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a chat log of n messages. You are given two string arrays messages and senders
where messages[i] is a message sent by senders[i].

A message is list of words that are separated by a single space with no leading or trailing
spaces. The word count of a sender is the total number of words sent by the sender. Note
that a sender may send more than one message.

Return the sender with the largest word count. If there is more than one sender with the
largest word count, return the one with the lexicographically largest name.

Note:

- Uppercase letters come before lowercase letters in lexicographical order.
- "Alice" and "alice" are distinct.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2284
bun fullcheck 2284
```
