/**
 * 933. Number of Recent Calls
 * https://leetcode.com/problems/number-of-recent-calls/
 * Difficulty: Easy
 *
 * You have a RecentCounter class which counts the number of recent requests within
 * a certain time frame.
 *
 * Implement the RecentCounter class:
 * - RecentCounter() Initializes the counter with zero recent requests.
 * - int ping(int t) Adds a new request at time t, where t represents some time in
 *   milliseconds, and returns the number of requests that has happened in the past
 *   3000 milliseconds (including the new request). Specifically, return the number
 *   of requests that have happened in the inclusive range [t - 3000, t].
 *
 * It is guaranteed that every call to ping uses a strictly larger value of t than
 * the previous call.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [t: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (t: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
