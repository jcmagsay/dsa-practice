import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2710,
  slug: "remove-trailing-zeros-from-a-string",
  title: "Remove Trailing Zeros From a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-trailing-zeros-from-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
