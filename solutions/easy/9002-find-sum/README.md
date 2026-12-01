# 9002. Find Sum

- Difficulty: **Easy**
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Find two entries in an integer array whose values add up to 2022 and
return their product. Use two distinct indices. The values may be equal.
If multiple pairs match, return the product of any matching pair.
If no pair matches, return null. Leave the input array unchanged.

## Input constraints

- The input is an array of integers.
- The target is always `2022`.
- The two entries must have distinct indices, even when their values are equal.

## Examples and test coverage

### Lite · core behavior

- **multiplies a matching pair separated by another entry**
  - Input: `[[1000,20,1022,5]]`
  - Expected: `1022000`
- **uses two distinct entries with the same value**
  - Input: `[[1011,1011]]`
  - Expected: `1022121`
- **rejects using a single entry twice**
  - Input: `[[1011]]`
  - Expected: `null`
- **returns null when every pair falls below the target**
  - Input: `[[1,2,3]]`
  - Expected: `null`
- **finds a pair when the larger value comes first**
  - Input: `[[2017,5]]`
  - Expected: `10085`

### Hard · edge and outlier behavior

- **returns null for an empty array**
  - Input: `[[]]`
  - Expected: `null`
- **returns a product of zero for a valid pair**
  - Input: `[[7,2022,0]]`
  - Expected: `0`
- **finds a negative value paired with a value above the target**
  - Input: `[[2032,8,-10]]`
  - Expected: `-20320`
- **accepts either product when two different pairs match**
  - Input: `[[1000,1011,1022,1011]]`
  - Expected: `1022000` or `1022121`
- **rejects two copies of a value whose double exceeds the target**
  - Input: `[[1022,1022]]`
  - Expected: `null`

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 9002
bun hard 9002
```
