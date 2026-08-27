# 1656. Design an Ordered Stream

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/design-an-ordered-stream/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a stream of n (idKey, value) pairs arriving in an arbitrary order, where idKey is
an integer between 1 and n and value is a string. No two pairs have the same id.

Design a stream that returns the values in increasing order of their IDs by returning a chunk
(list) of values after each insertion. The concatenation of all the chunks should result in a
list of the sorted values.

Implement the OrderedStream class:

- OrderedStream(int n) Constructs the stream to take n values.
- String[] insert(int idKey, String value) Inserts the pair (idKey, value) into the stream,
  then returns the largest possible chunk of currently inserted values that appear next in
  the order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1656
bun fullcheck 1656
```
