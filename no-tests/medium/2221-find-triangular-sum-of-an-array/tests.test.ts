import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2221,
  slug: "find-triangular-sum-of-an-array",
  title: "Find Triangular Sum of an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-triangular-sum-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
