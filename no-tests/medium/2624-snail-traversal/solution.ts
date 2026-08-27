/**
 * 2624. Snail Traversal
 * https://leetcode.com/problems/snail-traversal/
 * Difficulty: Medium
 *
 * Write code that enhances all arrays such that you can call the snail(rowsCount,
 * colsCount) method that transforms the 1D array into a 2D array organised in the
 * pattern known as snail traversal order. Invalid input values should output an
 * empty array. If rowsCount * colsCount !== nums.length, the input is considered invalid.
 *
 * Snail traversal order starts at the top left cell with the first value of the
 * current array. It then moves through the entire first column from top to bottom,
 * followed by moving to the next column on the right and traversing it from bottom
 * to top. This pattern continues, alternating the direction of traversal with each
 * column, until the entire current array is covered. For example, when given the
 * input array [19, 10, 3, 7, 9, 8, 5, 2, 1, 17, 16, 14, 12, 18, 6, 13, 11, 20, 4, 15]
 * with rowsCount = 5 and colsCount = 4, the desired output matrix is shown below.
 * Note that iterating the matrix following the arrows corresponds to the order
 * of numbers in the original array.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [rowsCount: unknown, colsCount: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (rowsCount: unknown, colsCount: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
