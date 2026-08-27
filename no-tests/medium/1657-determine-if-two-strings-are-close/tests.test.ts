import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1657,
  slug: "determine-if-two-strings-are-close",
  title: "Determine if Two Strings Are Close",
  difficulty: "medium",
  url: "https://leetcode.com/problems/determine-if-two-strings-are-close/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
