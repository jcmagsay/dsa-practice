import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 435,
  slug: "non-overlapping-intervals",
  title: "Non-overlapping Intervals",
  difficulty: "medium",
  url: "https://leetcode.com/problems/non-overlapping-intervals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
