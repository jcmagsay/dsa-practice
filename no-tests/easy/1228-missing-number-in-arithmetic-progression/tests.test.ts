import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1228,
  slug: "missing-number-in-arithmetic-progression",
  title: "Missing Number In Arithmetic Progression",
  difficulty: "easy",
  url: "https://leetcode.com/problems/missing-number-in-arithmetic-progression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
