import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1987,
  slug: "number-of-unique-good-subsequences",
  title: "Number of Unique Good Subsequences",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-unique-good-subsequences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
