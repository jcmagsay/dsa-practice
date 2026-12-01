/**
 * 2951. Find the Peaks
 * https://leetcode.com/problems/find-the-peaks/
 * Difficulty: Easy
 *
 * You are given a 0-indexed array mountain. Your task is to find all the peaks in the
 * mountain array.
 *
 * Return an array that consists of indices of peaks in the given array in any order.
 *
 * Notes:
 * - A peak is defined as an element that is strictly greater than its neighboring elements.
 * - The first and last elements of the array are not a peak.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [mountain: number[]];
export type Result = number[];

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (mountain: number[]): number[] => {

  if (!mountain.length || mountain.length < 3) {
    return [];
  }

  let peaks: number[] = [];

  for (let i: number = 1; i < mountain.length - 1; i++) {
    const prev = Number(mountain[i - 1]);
    const current = Number(mountain[i]);
    const next = Number(mountain[i + 1]);

    if (prev < current && current > next) {
      peaks.push(i);
    }

  }

  return peaks;
};

// ========== END: YOUR SOLUTION ==========
