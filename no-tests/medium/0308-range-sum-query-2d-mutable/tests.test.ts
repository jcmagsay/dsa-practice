import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 308,
  slug: "range-sum-query-2d-mutable",
  title: "Range Sum Query 2D - Mutable",
  difficulty: "medium",
  url: "https://leetcode.com/problems/range-sum-query-2d-mutable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
