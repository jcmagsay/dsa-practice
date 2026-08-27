import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1007,
  slug: "minimum-domino-rotations-for-equal-row",
  title: "Minimum Domino Rotations For Equal Row",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
