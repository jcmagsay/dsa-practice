import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1753,
  slug: "maximum-score-from-removing-stones",
  title: "Maximum Score From Removing Stones",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-score-from-removing-stones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
