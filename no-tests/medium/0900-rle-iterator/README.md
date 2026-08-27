# 900. RLE Iterator

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/rle-iterator/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We can use run-length encoding (i.e., RLE) to encode a sequence of integers. In a run-length
encoded array of even length encoding (0-indexed), for all even i, encoding[i] tells us the
number of times that the non-negative integer value encoding[i + 1] is repeated in the sequence.

- For example, the sequence arr = [8,8,8,5,5] can be encoded to be encoding = [3,8,2,5].
  encoding = [3,8,0,9,2,5] and encoding = [2,8,1,8,2,5] are also valid RLE of arr.

Given a run-length encoded array, design an iterator that iterates through it.

Implement the RLEIterator class:

- RLEIterator(int[] encoded) Initializes the object with the encoded array encoded.
- int next(int n) Exhausts the next n elements and returns the last element exhausted in this
  way. If there is no element left to exhaust, return -1 instead.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 900
bun fullcheck 900
```
