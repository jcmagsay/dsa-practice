/**
 * 927. Three Equal Parts
 * https://leetcode.com/problems/three-equal-parts/
 * Difficulty: Hard
 *
 * You are given an array arr which consists of only zeros and ones, divide the array into three
 * non-empty parts such that all of these parts represent the same binary value.
 *
 * If it is possible, return any [i, j] with i + 1 < j, such that:
 * - arr[0], arr[1], ..., arr[i] is the first part,
 * - arr[i + 1], arr[i + 2], ..., arr[j - 1] is the second part, and
 * - arr[j], arr[j + 1], ..., arr[arr.length - 1] is the third part.
 * - All three parts have equal binary values.
 *
 * If it is not possible, return [-1, -1].
 *
 * Note that the entire part is used when considering what binary value it represents. For example,
 * [1,1,0] represents 6 in decimal, not 3. Also, leading zeros are allowed, so [0,1,1] and [1,1]
 * represent the same value.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [arr: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (arr: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
