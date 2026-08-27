/**
 * 702. Search in a Sorted Array of Unknown Size
 * https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/
 * Difficulty: Medium
 *
 * This is an interactive problem.
 *
 * You have a sorted array of unique elements and an unknown size. You do not have an access
 * to the array but you can use the ArrayReader interface to access it. You can call
 * ArrayReader.get(i) that:
 * - returns the value at the ith index (0-indexed) of the secret array (i.e., secret[i]), or
 * - returns 231 - 1 if the i is out of the boundary of the array.
 *
 * You are also given an integer target.
 *
 * Return the index k of the hidden array where secret[k] == target or return -1 otherwise.
 *
 * You must write an algorithm with O(log n) runtime complexity.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [reader: unknown, target: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (reader: unknown, target: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
