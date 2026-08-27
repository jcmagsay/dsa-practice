# 2166. Design Bitset

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-bitset/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A Bitset is a data structure that compactly stores bits.

Implement the Bitset class:

- Bitset(int size) Initializes the Bitset with size bits, all of which are 0.
- void fix(int idx) Updates the value of the bit at the index idx to 1. If the value was
  already 1, no change occurs.
- void unfix(int idx) Updates the value of the bit at the index idx to 0. If the value
  was already 0, no change occurs.
- void flip() Flips the values of each bit in the Bitset. In other words, all bits with
  value 0 will now have value 1 and vice versa.
- boolean all() Checks if the value of each bit in the Bitset is 1. Returns true if it
  satisfies the condition, false otherwise.
- boolean one() Checks if there is at least one bit in the Bitset with value 1. Returns
  true if it satisfies the condition, false otherwise.
- int count() Returns the total number of bits in the Bitset which have value 1.
- String toString() Returns the current composition of the Bitset. Note that in the
  resultant string, the character at the ith index should coincide with the value at
  the ith bit of the Bitset.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2166
bun fullcheck 2166
```
