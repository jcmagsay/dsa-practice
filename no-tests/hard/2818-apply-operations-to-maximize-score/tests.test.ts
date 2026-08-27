import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2818,
  slug: "apply-operations-to-maximize-score",
  title: "Apply Operations to Maximize Score",
  difficulty: "hard",
  url: "https://leetcode.com/problems/apply-operations-to-maximize-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
