/**
 * 2628. JSON Deep Equal
 * https://leetcode.com/problems/json-deep-equal/
 * Difficulty: Medium
 *
 * Given two values o1 and o2, return a boolean value indicating whether two values, o1 and o2,
 * are deeply equal.
 *
 * For two values to be deeply equal, the following conditions must be met:
 * - If both values are primitive types, they are deeply equal if they pass the === equality check.
 * - If both values are arrays, they are deeply equal if they have the same elements in the same
 *   order, and each element is also deeply equal according to these conditions.
 * - If both values are objects, they are deeply equal if they have the same keys, and the
 *   associated values for each key are also deeply equal according to these conditions.
 *
 * You may assume both values are the output of JSON.parse. In other words, they are valid JSON.
 *
 * Please solve it without using lodash's _.isEqual() function
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [o1: unknown, o2: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (o1: unknown, o2: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
