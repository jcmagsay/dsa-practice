# 604. Design Compressed String Iterator

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/design-compressed-string-iterator/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design and implement a data structure for a compressed string iterator. The given compressed
string will be in the form of each letter followed by a positive integer representing the
number of this letter existing in the original uncompressed string.

Implement the StringIterator class:

- next() Returns the next character if the original string still has uncompressed characters,
  otherwise returns a white space.
- hasNext() Returns true if there is any letter needs to be uncompressed in the original string,
  otherwise returns false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 604
bun fullcheck 604
```
