import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2416,
  slug: "sum-of-prefix-scores-of-strings",
  title: "Sum of Prefix Scores of Strings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-prefix-scores-of-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
