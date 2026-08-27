# 7. Reverse Integer

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/reverse-integer/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a signed 32-bit integer x, return x with its digits reversed.
If reversing x causes the value to go outside the signed 32-bit integer
range [-2^31, 2^31 - 1], then return 0.

## Input constraints

- `-2^31 <= x <= 2^31 - 1`
- Return `0` when the reversed value overflows signed 32-bit range.

## Examples

### Obvious cases

**positive**

- Input arguments: `[123]`
- Expected: `321`

**Why this is correct:** Reversing the decimal digits of `123` gives `321`, which is inside signed 32-bit range, so the answer is `321`.

**negative**

- Input arguments: `[-123]`
- Expected: `-321`

**Why this is correct:** Reversing the decimal digits of `-123` gives `-321`, which is inside signed 32-bit range, so the answer is `-321`.

**four positive digits**

- Input arguments: `[9876]`
- Expected: `6789`

**Why this is correct:** Reversing the decimal digits of `9876` gives `6789`, which is inside signed 32-bit range, so the answer is `6789`.

**negative with an interior zero**

- Input arguments: `[-908]`
- Expected: `-809`

**Why this is correct:** Reversing the decimal digits of `-908` gives `-809`, which is inside signed 32-bit range, so the answer is `-809`.

**large result still in range**

- Input arguments: `[1463847412]`
- Expected: `2147483641`

**Why this is correct:** Reversing the decimal digits of `1463847412` gives `2147483641`, which is inside signed 32-bit range, so the answer is `2147483641`.

### Edge and outlier cases

**drops leading zeroes**

- Input arguments: `[120]`
- Expected: `21`

**Why this is correct:** Reversing the decimal digits of `120` gives `21`, which is inside signed 32-bit range, so the answer is `21`.

**zero**

- Input arguments: `[0]`
- Expected: `0`

**Why this is correct:** Reversing the decimal digits of `0` gives `0`, which is inside signed 32-bit range, so the answer is `0`.

**32-bit overflow**

- Input arguments: `[1534236469]`
- Expected: `0`

**Why this is correct:** Reversing the digits gives `9646324351`, which lies outside `[-2^31, 2^31 - 1]`; the required overflow result is therefore `0`.

**negative 32-bit overflow**

- Input arguments: `[-1563847412]`
- Expected: `0`

**Why this is correct:** Reversing the digits gives `-2147483651`, which lies outside `[-2^31, 2^31 - 1]`; the required overflow result is therefore `0`.

**minimum 32-bit integer reverses out of range**

- Input arguments: `[-2147483648]`
- Expected: `0`

**Why this is correct:** Reversing the digits gives `-8463847412`, which lies outside `[-2^31, 2^31 - 1]`; the required overflow result is therefore `0`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 7
bun fullcheck 7
bun perfcheck 7
```
