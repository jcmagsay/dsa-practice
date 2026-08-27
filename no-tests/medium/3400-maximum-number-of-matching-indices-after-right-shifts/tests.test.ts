import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3400,
  slug: "maximum-number-of-matching-indices-after-right-shifts",
  title: "Maximum Number of Matching Indices After Right Shifts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
