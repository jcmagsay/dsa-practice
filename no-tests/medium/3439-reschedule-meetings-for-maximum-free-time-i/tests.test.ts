import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3439,
  slug: "reschedule-meetings-for-maximum-free-time-i",
  title: "Reschedule Meetings for Maximum Free Time I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
