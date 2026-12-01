/**
 * 13. Roman to Integer
 * https://leetcode.com/problems/roman-to-integer/
 * Difficulty: Easy
 *
 * Roman numerals are represented by seven different symbols: `I`, `V`, `X`,
 * `L`, `C`, `D` and `M`.
 *
 * Symbol       Value
 * I            1
 * V            5
 * X            10
 * L            50
 * C            100
 * D            500
 * M            1000
 *
 * For example, `2` is written as `II` in Roman numeral, just two one's
 * added together. `12` is written as `XII`, which is simply `X + II`.
 * The number `27` is written as `XXVII`, which is `XX + V + II`.
 *
 * Roman numerals are usually written largest to smallest from left to right.
 * However, the numeral for four is not `IIII`. Instead, the number four is
 * written as `IV`. Because the one is before the five we subtract it making
 * four. The same principle applies to the number nine, which is written as
 * `IX`. There are six instances where subtraction is used:
 *
 * - `I` can be placed before `V (5)` and `X (10)` to make 4 and 9.
 * - `X` can be placed before `L (50)` and `C (100)` to make 40 and 90.
 * - `C` can be placed before `D (500)` and `M (1000)` to make 400 and 900.
 *
 * Given a roman numeral, convert it to an integer.
 */

// ---------- Types ----------
export type A = [string];
export type R = number; // ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (s: string): number => {
  const values: Readonly<Record<string, number>> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
    IV: 4,
    IX: 9,
    XL: 40,
    XC: 90,
    CD: 400,
    CM: 900,
  };
  let total = 0;

  for (let index = 0; index < s.length;) {
    const pairValue = values[s.slice(index, index + 2)];
    if (index + 1 < s.length && pairValue !== undefined) {
      total += pairValue;
      index += 2;
    } else {
      total += values[s.charAt(index)]!;
      index += 1;
    }
  }

  return total;
}; // ========== END: YOUR SOLUTION ==========
