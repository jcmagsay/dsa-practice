/**
 * 2755. Deep Merge of Two Objects
 * https://leetcode.com/problems/deep-merge-of-two-objects/
 * Difficulty: Medium
 *
 * Given two values obj1 and obj2, return a deepmerged value.
 *
 * Values should be deepmerged according to these rules:
 * - If the two values are objects, the resulting object should have all the keys that exist
 *   on either object. If a key belongs to both objects, deepmerge the two associated values.
 *   Otherwise, add the key-value pair to the resulting object.
 * - If the two values are arrays, the resulting array should be the same length as the longer
 *   array. Apply the same logic as you would with objects, but treat the indices as keys.
 * - Otherwise the resulting value is obj2.
 *
 * You can assume obj1 and obj2 are the output of JSON.parse().
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [obj1: unknown, obj2: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (obj1: unknown, obj2: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
