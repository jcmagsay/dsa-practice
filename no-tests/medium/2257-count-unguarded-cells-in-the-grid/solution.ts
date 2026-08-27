/**
 * 2257. Count Unguarded Cells in the Grid
 * https://leetcode.com/problems/count-unguarded-cells-in-the-grid/
 * Difficulty: Medium
 *
 * You are given two integers m and n representing a 0-indexed m x n grid. You are also given two
 * 2D integer arrays guards and walls where guards[i] = [rowi, coli] and walls[j] = [rowj, colj]
 * represent the positions of the ith guard and jth wall respectively.
 *
 * A guard can see every cell in the four cardinal directions (north, east, south, or west) starting
 * from their position unless obstructed by a wall or another guard. A cell is guarded if there is
 * at least one guard that can see it.
 *
 * Return the number of unoccupied cells that are not guarded.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [m: unknown, n: unknown, guards: unknown, walls: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  m: unknown,
  n: unknown,
  guards: unknown,
  walls: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
