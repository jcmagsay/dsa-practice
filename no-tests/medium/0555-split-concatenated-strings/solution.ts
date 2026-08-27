/**
 * 555. Split Concatenated Strings
 * https://leetcode.com/problems/split-concatenated-strings/
 * Difficulty: Medium
 *
 * You are given an array of strings strs. You could concatenate these strings together into a
 * loop, where for each string, you could choose to reverse it or not. Among all the possible loops
 *
 * Return the lexicographically largest string after cutting the loop, which will make the looped
 * string into a regular one.
 *
 *
 * Specifically, to find the lexicographically largest string, you need to experience two phases:
 * 1. Concatenate all the strings into a loop, where you can reverse some strings or not and connect
 *    them in the same order as given.
 * 2. Cut and make one breakpoint in any place of the loop, which will make the looped string into
 *    a regular one starting from the character at the cutpoint.
 *
 * And your job is to find the lexicographically largest one among all the possible regular strings.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [strs: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (strs: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
