import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 413,
  slug: "arithmetic-slices",
  title: "Arithmetic Slices",
  difficulty: "medium",
  url: "https://leetcode.com/problems/arithmetic-slices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
