/**
 * 2936. Number of Equal Numbers Blocks
 * https://leetcode.com/problems/number-of-equal-numbers-blocks/
 * Difficulty: Medium
 *
 * You are given a 0-indexed array of integers, nums. The following property holds for nums:
 * - All occurrences of a value are adjacent. In other words, if there are two indices i < j
 *   such that nums[i] == nums[j], then for every index k that i < k < j, nums[k] == nums[i].
 *
 * Since nums is a very large array, you are given an instance of the class BigArray which has
 * the following functions:
 * - int at(long long index): Returns the value of nums[i].
 * - void size(): Returns nums.length.
 *
 * Let's partition the array into maximal blocks such that each block contains equal values.
 * Return the number of these blocks.
 *
 * Note that if you want to test your solution using a custom test, behavior for tests with
 * nums.length > 10 is undefined.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [elements: unknown, index: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (elements: unknown, index: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
