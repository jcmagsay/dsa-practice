import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1640,
  slug: "check-array-formation-through-concatenation",
  title: "Check Array Formation Through Concatenation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-array-formation-through-concatenation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
