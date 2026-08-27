import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2644,
  slug: "find-the-maximum-divisibility-score",
  title: "Find the Maximum Divisibility Score",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-maximum-divisibility-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
