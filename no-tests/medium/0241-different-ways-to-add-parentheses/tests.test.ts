import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 241,
  slug: "different-ways-to-add-parentheses",
  title: "Different Ways to Add Parentheses",
  difficulty: "medium",
  url: "https://leetcode.com/problems/different-ways-to-add-parentheses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
