import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1736,
  slug: "latest-time-by-replacing-hidden-digits",
  title: "Latest Time by Replacing Hidden Digits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
