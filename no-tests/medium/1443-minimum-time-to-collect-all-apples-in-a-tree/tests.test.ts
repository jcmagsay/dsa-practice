import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1443,
  slug: "minimum-time-to-collect-all-apples-in-a-tree",
  title: "Minimum Time to Collect All Apples in a Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
