import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1541,
  slug: "minimum-insertions-to-balance-a-parentheses-string",
  title: "Minimum Insertions to Balance a Parentheses String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
