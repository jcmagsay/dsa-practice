/**
 * 2622. Cache With Time Limit
 * https://leetcode.com/problems/cache-with-time-limit/
 * Difficulty: Medium
 *
 * Write a class that allows getting and setting key-value pairs, however a time until
 * expiration is associated with each key.
 *
 * The class has three public methods:
 * - set(key, value, duration): accepts an integer key, an integer value, and a duration
 *   in milliseconds. Once the duration has elapsed, the key should be inaccessible.
 *   The method should return true if the same un-expired key already exists and false
 *   otherwise. Both the value and duration should be overwritten if the key already exists.
 *
 * - get(key): if an un-expired key exists, it should return the associated value.
 *   Otherwise it should return -1.
 *
 * - count(): returns the count of un-expired keys.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [key: unknown, value: unknown, duration: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  key: unknown,
  value: unknown,
  duration: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
