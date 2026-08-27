import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1480,
  slug: "running-sum-of-1d-array",
  title: "Running Sum of 1d Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/running-sum-of-1d-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
