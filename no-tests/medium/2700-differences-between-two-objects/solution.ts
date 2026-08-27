/**
 * 2700. Differences Between Two Objects
 * https://leetcode.com/problems/differences-between-two-objects/
 * Difficulty: Medium
 *
 * Write a function that accepts two deeply nested objects or arrays obj1 and obj2 and returns
 * a new object representing their differences.
 *
 * The function should compare the properties of the two objects and identify any changes.
 * The returned object should only contains keys where the value is different from obj1 to obj2.
 *
 * For each changed key, the value should be represented as an array [obj1 value, obj2 value].
 * Keys that exist in one object but not in the other should not be included in the returned
 * object. The end result should be a deeply nested object where each leaf value is a
 * difference array.
 *
 * When comparing two arrays, the indices of the arrays are considered to be their keys.
 *
 * You may assume that both objects are the output of JSON.parse.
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
