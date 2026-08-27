import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2272,
  slug: "substring-with-largest-variance",
  title: "Substring With Largest Variance",
  difficulty: "hard",
  url: "https://leetcode.com/problems/substring-with-largest-variance/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
