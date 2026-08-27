import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3402,
  slug: "minimum-operations-to-make-columns-strictly-increasing",
  title: "Minimum Operations to Make Columns Strictly Increasing",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
