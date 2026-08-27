import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 371,
  slug: "sum-of-two-integers",
  title: "Sum of Two Integers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-two-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
