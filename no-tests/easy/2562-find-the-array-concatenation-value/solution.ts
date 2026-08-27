/**
 * 2562. Find the Array Concatenation Value
 * https://leetcode.com/problems/find-the-array-concatenation-value/
 * Difficulty: Easy
 *
 * You are given a 0-indexed integer array nums.
 *
 * The concatenation of two numbers is the number formed by concatenating their numerals.
 * - For example, the concatenation of 15, 49 is 1549.
 *
 * The concatenation value of nums is initially equal to 0. Perform this operation until nums
 * becomes empty:
 * - If nums has a size greater than one, add the value of the concatenation of the first and
 *   the last element to the concatenation value of nums, and remove those two elements from
 *   nums. For example, if the nums was [1, 2, 4, 5, 6], add 16 to the concatenation value.
 * - If only one element exists in nums, add its value to the concatenation value of nums,
 *   then remove it.
 *
 * Return the concatenation value of nums.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [nums: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (nums: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
