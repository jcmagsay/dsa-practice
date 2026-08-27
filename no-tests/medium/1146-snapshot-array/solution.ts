/**
 * 1146. Snapshot Array
 * https://leetcode.com/problems/snapshot-array/
 * Difficulty: Medium
 *
 * Implement a SnapshotArray that supports the following interface:
 * - SnapshotArray(int length) initializes an array-like data structure with the given length.
 *   Initially, each element equals 0.
 * - void set(index, val) sets the element at the given index to be equal to val.
 * - int snap() takes a snapshot of the array and returns the snapId: the total number of times
 *   we called snap() minus 1.
 * - int get(index, snapId) returns the value at the given index, at the time we took the
 *   snapshot with the given snapId
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [length: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (length: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
