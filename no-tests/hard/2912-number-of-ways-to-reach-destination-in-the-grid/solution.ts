/**
 * 2912. Number of Ways to Reach Destination in the Grid
 * https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/
 * Difficulty: Hard
 *
 * You are given two integers n and m which represent the size of a 1-indexed grid. You are
 * also given an integer k, a 1-indexed integer array source and a 1-indexed integer array
 * dest, where source and dest are in the form [x, y] representing a cell on the given grid.
 *
 * You can move through the grid in the following way:
 * - You can go from cell [x1, y1] to cell [x2, y2] if either x1 == x2 or y1 == y2.
 * - Note that you can't move to the cell you are already in e.g. x1 == x2 and y1 == y2.
 *
 * Return the number of ways you can reach dest from source by moving through the grid exactly
 * k times.
 *
 * Since the answer may be very large, return it modulo 109 + 7.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [
  n: unknown,
  m: unknown,
  k: unknown,
  source: unknown,
  dest: unknown,
];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  n: unknown,
  m: unknown,
  k: unknown,
  source: unknown,
  dest: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
