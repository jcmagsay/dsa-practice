import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2239,
  slug: "find-closest-number-to-zero",
  title: "Find Closest Number to Zero",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-closest-number-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
