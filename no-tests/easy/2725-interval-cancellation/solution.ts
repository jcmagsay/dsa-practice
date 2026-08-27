/**
 * 2725. Interval Cancellation
 * https://leetcode.com/problems/interval-cancellation/
 * Difficulty: Easy
 *
 * Given a function fn, an array of arguments args, and an interval time t, return a cancel
 * function cancelFn.
 *
 * After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.
 * > setTimeout(cancelFn, cancelTimeMs)
 *
 * The function fn should be called with args immediately and then called again every t
 * milliseconds until cancelFn is called at cancelTimeMs ms.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [fn: unknown, args: unknown, t: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (fn: unknown, args: unknown, t: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
