import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2942,
  slug: "find-words-containing-character",
  title: "Find Words Containing Character",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-words-containing-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
