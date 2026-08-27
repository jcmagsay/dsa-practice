/**
 * 1540. Can Convert String in K Moves
 * https://leetcode.com/problems/can-convert-string-in-k-moves/
 * Difficulty: Medium
 *
 * Given two strings s and t, your goal is to convert s into t in k moves or less.
 *
 * During the ith (1 <= i <= k) move you can:
 * - Choose any index j (1-indexed) from s, such that 1 <= j <= s.length and j has not been chosen
 *   in any previous move, and shift the character at that index i times.
 * - Do nothing.
 *
 * Shifting a character means replacing it by the next letter in the alphabet (wrapping around so
 * that 'z' becomes 'a'). Shifting a character by i means applying the shift operations i times.
 *
 * Remember that any index j can be picked at most once.
 *
 * Return true if it's possible to convert s into t in no more than k moves, otherwise return false.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [s: unknown, t: unknown, k: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (s: unknown, t: unknown, k: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
