/**
 * 3018. Maximum Number of Removal Queries That Can Be Processed I
 * https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/
 * Difficulty: Hard
 *
 * You are given a 0-indexed array nums and a 0-indexed array queries.
 *
 * You can do the following operation at the beginning at most once:
 * - Replace nums with a subsequence of nums.
 *
 * We start processing queries in the given order; for each query, we do the following:
 * - If the first and the last element of nums is less than queries[i], the processing of
 *   queries ends.
 * - Otherwise, we choose either the first or the last element of nums if it is greater
 *   than or equal to queries[i], and we remove the chosen element from nums.
 *
 * Return the maximum number of queries that can be processed by doing the operation optimally.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [nums: unknown, queries: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (nums: unknown, queries: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
