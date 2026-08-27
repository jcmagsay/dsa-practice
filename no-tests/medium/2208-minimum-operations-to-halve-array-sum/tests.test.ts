import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2208,
  slug: "minimum-operations-to-halve-array-sum",
  title: "Minimum Operations to Halve Array Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-halve-array-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
