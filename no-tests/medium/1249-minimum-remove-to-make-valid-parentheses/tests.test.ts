import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1249,
  slug: "minimum-remove-to-make-valid-parentheses",
  title: "Minimum Remove to Make Valid Parentheses",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
