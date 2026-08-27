import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 301,
  slug: "remove-invalid-parentheses",
  title: "Remove Invalid Parentheses",
  difficulty: "hard",
  url: "https://leetcode.com/problems/remove-invalid-parentheses/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
