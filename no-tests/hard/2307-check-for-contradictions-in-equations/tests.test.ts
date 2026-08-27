import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2307,
  slug: "check-for-contradictions-in-equations",
  title: "Check for Contradictions in Equations",
  difficulty: "hard",
  url: "https://leetcode.com/problems/check-for-contradictions-in-equations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
