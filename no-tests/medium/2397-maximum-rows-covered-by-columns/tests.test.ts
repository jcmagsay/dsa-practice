import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2397,
  slug: "maximum-rows-covered-by-columns",
  title: "Maximum Rows Covered by Columns",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-rows-covered-by-columns/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
