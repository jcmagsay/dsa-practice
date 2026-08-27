import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2544,
  slug: "alternating-digit-sum",
  title: "Alternating Digit Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/alternating-digit-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
