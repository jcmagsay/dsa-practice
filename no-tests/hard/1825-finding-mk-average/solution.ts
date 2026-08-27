/**
 * 1825. Finding MK Average
 * https://leetcode.com/problems/finding-mk-average/
 * Difficulty: Hard
 *
 * You are given two integers, m and k, and a stream of integers. You are tasked to implement a data
 * structure that calculates the MKAverage for the stream.
 *
 * The MKAverage can be calculated using these steps:
 * - If the number of the elements in the stream is less than m you should consider the MKAverage to
 *   be -1. Otherwise, copy the last m elements of the stream to a separate container.
 * - Remove the smallest k elements and the largest k elements from the container.
 * - Calculate the average value for the rest of the elements rounded down to the nearest integer.
 *
 * Implement the MKAverage class:
 * - MKAverage(int m, int k) Initializes the MKAverage object with an empty stream and the two
 *   integers m and k.
 * - void addElement(int num) Inserts a new element num into the stream.
 * - int calculateMKAverage() Calculates and returns the MKAverage for the current stream rounded
 *   down to the nearest integer.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [m: unknown, k: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (m: unknown, k: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
