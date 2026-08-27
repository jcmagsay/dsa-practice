import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1935,
  slug: "maximum-number-of-words-you-can-type",
  title: "Maximum Number of Words You Can Type",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-number-of-words-you-can-type/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
