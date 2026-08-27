/**
 * 2515. Shortest Distance to Target String in a Circular Array
 * https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/
 * Difficulty: Easy
 *
 * You are given a 0-indexed circular string array words and a string target. A circular array
 * means that the array's end connects to the array's beginning.
 * - Formally, the next element of words[i] is words[(i + 1) % n] and the previous element of
 *   words[i] is words[(i - 1 + n) % n], where n is the length of words.
 *
 * Starting from startIndex, you can move to either the next word or the previous word with 1
 * step at a time.
 *
 * Return the shortest distance needed to reach the string target. If the string target does not
 * exist in words, return -1.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [words: unknown, target: unknown, startIndex: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  words: unknown,
  target: unknown,
  startIndex: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
