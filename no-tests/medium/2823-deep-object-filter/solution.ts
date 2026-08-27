/**
 * 2823. Deep Object Filter
 * https://leetcode.com/problems/deep-object-filter/
 * Difficulty: Medium
 *
 * Given an object or an array obj and a function fn, return a filtered object or array
 * filteredObject.
 *
 * Function deepFilter should perform a deep filter operation on the obj. The deep filter
 * operation should remove properties for which the output of the filter function fn is
 * false, as well as any empty objects or arrays that remain after the keys have been removed.
 *
 * If the deep filter operation results in an empty object or array, with no remaining
 * properties, deepFilter should return undefined to indicate that there is no valid data
 * left in the filteredObject.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [obj: unknown, fn: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (obj: unknown, fn: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
