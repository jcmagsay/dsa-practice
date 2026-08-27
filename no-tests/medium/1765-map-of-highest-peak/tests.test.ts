import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1765,
  slug: "map-of-highest-peak",
  title: "Map of Highest Peak",
  difficulty: "medium",
  url: "https://leetcode.com/problems/map-of-highest-peak/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
