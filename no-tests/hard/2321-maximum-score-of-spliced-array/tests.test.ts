import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2321,
  slug: "maximum-score-of-spliced-array",
  title: "Maximum Score Of Spliced Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-score-of-spliced-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
