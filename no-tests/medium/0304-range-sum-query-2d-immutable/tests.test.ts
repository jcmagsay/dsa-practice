import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 304,
  slug: "range-sum-query-2d-immutable",
  title: "Range Sum Query 2D - Immutable",
  difficulty: "medium",
  url: "https://leetcode.com/problems/range-sum-query-2d-immutable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
