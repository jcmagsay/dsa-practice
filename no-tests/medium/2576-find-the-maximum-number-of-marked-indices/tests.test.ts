import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2576,
  slug: "find-the-maximum-number-of-marked-indices",
  title: "Find the Maximum Number of Marked Indices",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
