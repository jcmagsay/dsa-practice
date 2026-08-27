import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1877,
  slug: "minimize-maximum-pair-sum-in-array",
  title: "Minimize Maximum Pair Sum in Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
