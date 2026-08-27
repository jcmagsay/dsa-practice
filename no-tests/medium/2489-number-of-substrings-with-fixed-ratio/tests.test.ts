import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2489,
  slug: "number-of-substrings-with-fixed-ratio",
  title: "Number of Substrings With Fixed Ratio",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
