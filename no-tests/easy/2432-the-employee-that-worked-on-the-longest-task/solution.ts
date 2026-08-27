/**
 * 2432. The Employee That Worked on the Longest Task
 * https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/
 * Difficulty: Easy
 *
 * There are n employees, each with a unique id from 0 to n - 1.
 *
 * You are given a 2D integer array logs where logs[i] = [idi, leaveTimei] where:
 * - idi is the id of the employee that worked on the ith task, and
 * - leaveTimei is the time at which the employee finished the ith task. All the values
 *   leaveTimei are unique.
 *
 * Note that the ith task starts the moment right after the (i - 1)th task ends, and the 0th
 * task starts at time 0.
 *
 * Return the id of the employee that worked the task with the longest time. If there is a tie
 * between two or more employees, return the smallest id among them.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [n: unknown, logs: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (n: unknown, logs: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
