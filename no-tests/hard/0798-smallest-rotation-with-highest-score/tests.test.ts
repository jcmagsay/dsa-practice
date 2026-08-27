import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 798,
  slug: "smallest-rotation-with-highest-score",
  title: "Smallest Rotation with Highest Score",
  difficulty: "hard",
  url: "https://leetcode.com/problems/smallest-rotation-with-highest-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
