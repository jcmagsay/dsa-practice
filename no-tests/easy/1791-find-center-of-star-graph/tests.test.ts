import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1791,
  slug: "find-center-of-star-graph",
  title: "Find Center of Star Graph",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-center-of-star-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
