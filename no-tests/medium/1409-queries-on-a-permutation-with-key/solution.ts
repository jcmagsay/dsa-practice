/**
 * 1409. Queries on a Permutation With Key
 * https://leetcode.com/problems/queries-on-a-permutation-with-key/
 * Difficulty: Medium
 *
 * Given the array queries of positive integers between 1 and m, you have to process all
 * queries[i] (from i=0 to i=queries.length-1) according to the following rules:
 * - In the beginning, you have the permutation P=[1,2,3,...,m].
 * - For the current i, find the position of queries[i] in the permutation P (indexing from 0)
 *   and then move this at the beginning of the permutation P. Notice that the position of
 *   queries[i] in P is the result for queries[i].
 *
 * Return an array containing the result for the given queries.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [queries: unknown, m: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (queries: unknown, m: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
