/**
 * 3520. Minimum Threshold for Inversion Pairs Count
 * https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/
 * Difficulty: Medium
 *
 * You are given an array of integers nums and an integer k.
 *
 * An inversion pair with a threshold x is defined as a pair of indices (i, j) such that:
 * - i < j
 * - nums[i] > nums[j]
 * - The difference between the two numbers is at most x (i.e. nums[i] - nums[j] <= x).
 *
 * Your task is to determine the minimum integer min_threshold such that there are at least
 * k inversion pairs with threshold min_threshold.
 *
 * If no such integer exists, return -1.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [nums: unknown, k: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (nums: unknown, k: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
