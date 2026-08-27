import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1995,
  slug: "count-special-quadruplets",
  title: "Count Special Quadruplets",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-special-quadruplets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
