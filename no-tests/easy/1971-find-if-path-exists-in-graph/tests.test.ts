import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1971,
  slug: "find-if-path-exists-in-graph",
  title: "Find if Path Exists in Graph",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-if-path-exists-in-graph/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
