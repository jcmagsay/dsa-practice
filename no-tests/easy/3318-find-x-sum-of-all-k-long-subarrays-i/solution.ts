/**
 * 3318. Find X-Sum of All K-Long Subarrays I
 * https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/
 * Difficulty: Easy
 *
 * You are given an array nums of n integers and two integers k and x.
 *
 * The x-sum of an array is calculated by the following procedure:
 * - Count the occurrences of all elements in the array.
 * - Keep only the occurrences of the top x most frequent elements. If two elements
 *   have the same number of occurrences, the element with the bigger value is
 *   considered more frequent.
 * - Calculate the sum of the resulting array.
 *
 * Note that if an array has less than x distinct elements, its x-sum is the sum of the array.
 *
 Return an integer array answer of length n - k + 1 where answer[i] is the x-sum of the
 subarray nums[i..i + k - 1].
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [nums: unknown, k: unknown, x: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (nums: unknown, k: unknown, x: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
