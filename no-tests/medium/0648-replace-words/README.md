# 648. Replace Words

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/replace-words/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In English, we have a concept called root, which can be followed by some other words
to form another longer word - let's call this word successor. For example, the root
an, followed by other, which can form another word another.

Now, given a dictionary consisting of many roots and a sentence. You need to replace
all the successor in the sentence with the root forming it. If a successor has many
roots can form it, replace it with the root with the shortest length.

You need to output the sentence after the replacement.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 648
bun fullcheck 648
```
