import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 678,
  slug: "valid-parenthesis-string",
  title: "Valid Parenthesis String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/valid-parenthesis-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
