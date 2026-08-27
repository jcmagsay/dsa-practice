import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2843,
  slug: "count-symmetric-integers",
  title: "Count Symmetric Integers",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-symmetric-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
