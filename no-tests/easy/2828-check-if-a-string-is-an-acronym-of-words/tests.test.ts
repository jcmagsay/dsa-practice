import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2828,
  slug: "check-if-a-string-is-an-acronym-of-words",
  title: "Check if a String Is an Acronym of Words",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
