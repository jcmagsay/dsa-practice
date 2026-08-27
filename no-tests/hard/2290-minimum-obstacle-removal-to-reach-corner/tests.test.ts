import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2290,
  slug: "minimum-obstacle-removal-to-reach-corner",
  title: "Minimum Obstacle Removal to Reach Corner",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
