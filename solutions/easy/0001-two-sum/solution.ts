/**
 * 1. Two Sum
 * https://leetcode.com/problems/two-sum/
 * Difficulty: Easy
 *
 * Given an array of integers `nums` and an integer `target`, return indices
 * of the two numbers such that they add up to `target`.
 *
 * You may assume that each input would have exactly one solution, and you
 * may not use the same element twice.
 *
 * You can return the answer in any order.
 */

// import { NotImplementedError as TODO } from "../../../DsaSolution.ts";
// ---------- Types ----------
export type A = [number[], number];
export type R = number[];
// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (nums: number[], target: number): number[] => {
  // Map each value already visited to its index. This lets us find a matching
  // value in constant average time instead of scanning the array again.
  const seenIndices = new Map<number, number>();

  for (let index = 0; index < nums.length; index += 1) {
    const current = nums[index]!;

    // If current + complement = target, then complement = target - current.
    const complementIndex = seenIndices.get(target - current);

    if (complementIndex !== undefined) {
      return [complementIndex, index];
    }

    // Store current only after checking the map so the same array element
    // cannot be used twice. Duplicate values still work because a previous
    // occurrence will already have a different index.
    seenIndices.set(current, index);
  }

  // The problem guarantees one valid pair, so this is only a type-safe fallback.
  return [];
};
// ========== END: YOUR SOLUTION ==========
