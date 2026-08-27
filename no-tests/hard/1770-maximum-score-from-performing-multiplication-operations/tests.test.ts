import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1770,
  slug: "maximum-score-from-performing-multiplication-operations",
  title: "Maximum Score from Performing Multiplication Operations",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
