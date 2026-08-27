import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 307,
  slug: "range-sum-query-mutable",
  title: "Range Sum Query - Mutable",
  difficulty: "medium",
  url: "https://leetcode.com/problems/range-sum-query-mutable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
