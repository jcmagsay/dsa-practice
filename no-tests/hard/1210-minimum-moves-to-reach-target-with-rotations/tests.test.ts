import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1210,
  slug: "minimum-moves-to-reach-target-with-rotations",
  title: "Minimum Moves to Reach Target with Rotations",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
