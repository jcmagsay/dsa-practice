import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1208,
  slug: "get-equal-substrings-within-budget",
  title: "Get Equal Substrings Within Budget",
  difficulty: "medium",
  url: "https://leetcode.com/problems/get-equal-substrings-within-budget/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
