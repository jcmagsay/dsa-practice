/**
 * 1794. Count Pairs of Equal Substrings With Minimum Difference
 * https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/
 * Difficulty: Medium
 *
 * You are given two strings firstString and secondString that are 0-indexed and consist only
 * of lowercase English letters. Count the number of index quadruples (i,j,a,b) that satisfy
 * the following conditions:
 * - 0 <= i <= j < firstString.length
 * - 0 <= a <= b < secondString.length
 * - The substring of firstString that starts at the ith character and ends at the jth character
 *   (inclusive) is equal to the substring of secondString that starts at the ath character and
 *   ends at the bth character (inclusive).
 * - j - a is the minimum possible value among all quadruples that satisfy the previous conditions.
 *
 * Return the number of such quadruples.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [firstString: unknown, secondString: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (firstString: unknown, secondString: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
