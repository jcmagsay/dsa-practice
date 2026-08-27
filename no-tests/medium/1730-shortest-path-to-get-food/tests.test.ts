import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1730,
  slug: "shortest-path-to-get-food",
  title: "Shortest Path to Get Food",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-path-to-get-food/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
