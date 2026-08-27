import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1129,
  slug: "shortest-path-with-alternating-colors",
  title: "Shortest Path with Alternating Colors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-path-with-alternating-colors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
