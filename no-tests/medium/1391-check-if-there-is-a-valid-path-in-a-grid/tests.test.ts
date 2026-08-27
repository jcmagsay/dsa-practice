import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1391,
  slug: "check-if-there-is-a-valid-path-in-a-grid",
  title: "Check if There is a Valid Path in a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
