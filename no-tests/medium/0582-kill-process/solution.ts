/**
 * 582. Kill Process
 * https://leetcode.com/problems/kill-process/
 * Difficulty: Medium
 *
 * You have n processes forming a rooted tree structure. You are given two integer arrays pid
 * and ppid, where pid[i] is the ID of the ith process and ppid[i] is the ID of the ith process's
 * parent process.
 *
 * Each process has only one parent process but may have multiple children processes. Only one
 * process has ppid[i] = 0, which means this process has no parent process (the root of the tree).
 *
 * When a process is killed, all of its children processes will also be killed.
 *
 * Given an integer kill representing the ID of a process you want to kill, return a list of the
 * IDs of the processes that will be killed. You may return the answer in any order.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [pid: unknown, ppid: unknown, kill: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (pid: unknown, ppid: unknown, kill: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
