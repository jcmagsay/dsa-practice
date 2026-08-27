import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2139,
  slug: "minimum-moves-to-reach-target-score",
  title: "Minimum Moves to Reach Target Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-moves-to-reach-target-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
