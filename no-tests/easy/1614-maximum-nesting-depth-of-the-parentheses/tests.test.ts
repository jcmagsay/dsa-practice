import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1614,
  slug: "maximum-nesting-depth-of-the-parentheses",
  title: "Maximum Nesting Depth of the Parentheses",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
