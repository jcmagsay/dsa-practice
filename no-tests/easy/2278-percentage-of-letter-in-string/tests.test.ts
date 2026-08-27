import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2278,
  slug: "percentage-of-letter-in-string",
  title: "Percentage of Letter in String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/percentage-of-letter-in-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
