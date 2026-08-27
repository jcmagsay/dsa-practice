import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2485,
  slug: "find-the-pivot-integer",
  title: "Find the Pivot Integer",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-pivot-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
