import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1124,
  slug: "longest-well-performing-interval",
  title: "Longest Well-Performing Interval",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-well-performing-interval/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
