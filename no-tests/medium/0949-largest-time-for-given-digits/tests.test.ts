import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 949,
  slug: "largest-time-for-given-digits",
  title: "Largest Time for Given Digits",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-time-for-given-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
