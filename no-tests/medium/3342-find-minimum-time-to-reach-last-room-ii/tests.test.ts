import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3342,
  slug: "find-minimum-time-to-reach-last-room-ii",
  title: "Find Minimum Time to Reach Last Room II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
