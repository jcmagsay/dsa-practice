import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 317,
  slug: "shortest-distance-from-all-buildings",
  title: "Shortest Distance from All Buildings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-distance-from-all-buildings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
