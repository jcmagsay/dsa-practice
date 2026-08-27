/**
 * 1244. Design A Leaderboard
 * https://leetcode.com/problems/design-a-leaderboard/
 * Difficulty: Medium
 *
 * Design a Leaderboard class, which has 3 functions:
 * - addScore(playerId, score): Update the leaderboard by adding score to the given player's
 *   score. If there is no player with such id in the leaderboard, add him to the leaderboard
 *   with the given score.
 * - top(K): Return the score sum of the top K players.
 * - reset(playerId): Reset the score of the player with the given id to 0 (in other words
 *   erase it from the leaderboard). It is guaranteed that the player was added to the leaderboard
 *   before calling this function.
 *
 * Initially, the leaderboard is empty.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [playerId: unknown, score: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (playerId: unknown, score: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
