import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3247,
  slug: "number-of-subsequences-with-odd-sum",
  title: "Number of Subsequences with Odd Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-subsequences-with-odd-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
