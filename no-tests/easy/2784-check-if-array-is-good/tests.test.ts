import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2784,
  slug: "check-if-array-is-good",
  title: "Check if Array is Good",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-array-is-good/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
