import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2033,
  slug: "minimum-operations-to-make-a-uni-value-grid",
  title: "Minimum Operations to Make a Uni-Value Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
