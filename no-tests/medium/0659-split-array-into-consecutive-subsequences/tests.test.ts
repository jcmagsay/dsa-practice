import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 659,
  slug: "split-array-into-consecutive-subsequences",
  title: "Split Array into Consecutive Subsequences",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-array-into-consecutive-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
