/**
 * 2704. To Be Or Not To Be
 * https://leetcode.com/problems/to-be-or-not-to-be/
 * Difficulty: Easy
 *
 * Write a function expect that helps developers test their code. It should take in any
 * value val and return an object with the following two functions.
 *
 * - toBe(val) accepts another value and returns true if the two values === each other.
 *   If they are not equal, it should throw an error "Not Equal".
 * - notToBe(val) accepts another value and returns true if the two values !== each
 *   other. If they are equal, it should throw an error "Equal".
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [val: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (val: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
