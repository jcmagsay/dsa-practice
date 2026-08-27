/**
 * 981. Time Based Key-Value Store
 * https://leetcode.com/problems/time-based-key-value-store/
 * Difficulty: Medium
 *
 * Design a time-based key-value data structure that can store multiple values for the same key
 * at different time stamps and retrieve the key's value at a certain timestamp.
 *
 * Implement the TimeMap class:
 * - TimeMap() Initializes the object of the data structure.
 * - void set(String key, String value, int timestamp) Stores the key key with the value value
 *   at the given time timestamp.
 * - String get(String key, int timestamp) Returns a value such that set was called previously,
 *   with timestamp_prev <= timestamp. If there are multiple such values, it returns the value
 *   associated with the largest timestamp_prev. If there are no values, it returns "".
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [key: unknown, value: unknown, timestamp: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  key: unknown,
  value: unknown,
  timestamp: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
