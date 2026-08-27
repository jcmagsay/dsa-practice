/**
 * 1563. Stone Game V
 * https://leetcode.com/problems/stone-game-v/
 * Difficulty: Hard
 *
 * There are several stones arranged in a row, and each stone has an associated value which
 * is an integer given in the array stoneValue.
 *
 * In each round of the game, Alice divides the row into two non-empty rows (i.e. left row and
 * right row), then Bob calculates the value of each row which is the sum of the values of all
 * the stones in this row. Bob throws away the row which has the maximum value, and Alice's
 * score increases by the value of the remaining row. If the value of the two rows are equal,
 * Bob lets Alice decide which row will be thrown away. The next round starts with the remaining
 * row.
 *
 * The game ends when there is only one stone remaining. Alice's is initially zero.
 *
 * Return the maximum score that Alice can obtain.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [stoneValue: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (stoneValue: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
