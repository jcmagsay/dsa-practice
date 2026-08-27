/**
 * 565. Array Nesting
 * https://leetcode.com/problems/array-nesting/
 * Difficulty: Medium
 *
 * A zero-indexed array A of length N contains all integers from 0 to N-1.
 * Find and return the longest length of set S, where S[i] = {A[i],
 * A[A[i]], A[A[A[i]]], ... } subjected to the rule below.
 *
 * Suppose the first element in S starts with the selection of element
 * A[i] of index = i, the next element in S should be A[A[i]], and then
 * A[A[A[i]]]… By that analogy, we stop adding right before a duplicate
 * element occurs in S.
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
