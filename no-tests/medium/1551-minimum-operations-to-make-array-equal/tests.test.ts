import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1551,
  slug: "minimum-operations-to-make-array-equal",
  title: "Minimum Operations to Make Array Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-make-array-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
