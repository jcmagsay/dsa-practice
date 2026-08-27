import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 303,
  slug: "range-sum-query-immutable",
  title: "Range Sum Query - Immutable",
  difficulty: "easy",
  url: "https://leetcode.com/problems/range-sum-query-immutable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
