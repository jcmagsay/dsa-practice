import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1263,
  slug: "minimum-moves-to-move-a-box-to-their-target-location",
  title: "Minimum Moves to Move a Box to Their Target Location",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
