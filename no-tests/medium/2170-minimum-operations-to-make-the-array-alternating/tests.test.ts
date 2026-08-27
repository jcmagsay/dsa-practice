import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2170,
  slug: "minimum-operations-to-make-the-array-alternating",
  title: "Minimum Operations to Make the Array Alternating",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
