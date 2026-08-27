import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2501,
  slug: "longest-square-streak-in-an-array",
  title: "Longest Square Streak in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-square-streak-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
