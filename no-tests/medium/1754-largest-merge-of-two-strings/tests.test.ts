import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1754,
  slug: "largest-merge-of-two-strings",
  title: "Largest Merge Of Two Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-merge-of-two-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
