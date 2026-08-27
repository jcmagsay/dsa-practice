import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2396,
  slug: "strictly-palindromic-number",
  title: "Strictly Palindromic Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/strictly-palindromic-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
