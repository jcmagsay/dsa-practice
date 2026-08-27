/**
 * 3431. Minimum Unlocked Indices to Sort Nums
 * https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/
 * Difficulty: Medium
 *
 * You are given an array nums consisting of integers between 1 and 3, and a binary array
 * locked of the same size.
 *
 * We consider nums sortable if it can be sorted using adjacent swaps, where a swap between
 * two indices i and i + 1 is allowed if nums[i] - nums[i + 1] == 1 and locked[i] == 0.
 *
 * In one operation, you can unlock any index i by setting locked[i] to 0.
 *
 * Return the minimum number of operations needed to make nums sortable. If it is not possible
 * to make nums sortable, return -1.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [nums: unknown, locked: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (nums: unknown, locked: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
