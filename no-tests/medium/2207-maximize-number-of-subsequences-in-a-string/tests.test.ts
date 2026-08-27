import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2207,
  slug: "maximize-number-of-subsequences-in-a-string",
  title: "Maximize Number of Subsequences in a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
