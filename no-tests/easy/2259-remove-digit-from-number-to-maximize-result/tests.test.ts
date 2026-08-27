import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2259,
  slug: "remove-digit-from-number-to-maximize-result",
  title: "Remove Digit From Number to Maximize Result",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
