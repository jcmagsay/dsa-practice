import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3341,
  slug: "find-minimum-time-to-reach-last-room-i",
  title: "Find Minimum Time to Reach Last Room I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
