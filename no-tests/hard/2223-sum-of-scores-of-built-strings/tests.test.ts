import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2223,
  slug: "sum-of-scores-of-built-strings",
  title: "Sum of Scores of Built Strings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-scores-of-built-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
