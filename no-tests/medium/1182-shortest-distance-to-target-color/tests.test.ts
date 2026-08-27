import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1182,
  slug: "shortest-distance-to-target-color",
  title: "Shortest Distance to Target Color",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-distance-to-target-color/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
