/**
 * 2715. Timeout Cancellation
 * https://leetcode.com/problems/timeout-cancellation/
 * Difficulty: Easy
 *
 * Given a function fn, an array of arguments args, and a timeout t in milliseconds,
 * return a cancel function cancelFn.
 *
 * After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.
 * > setTimeout(cancelFn, cancelTimeMs)
 *
 * Initially, the execution of the function fn should be delayed by t milliseconds.
 *
 * If, before the delay of t milliseconds, the function cancelFn is invoked, it should
 * cancel the delayed execution of fn. Otherwise, if cancelFn is not invoked within the
 * specified delay t, fn should be executed with the provided args as arguments.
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
