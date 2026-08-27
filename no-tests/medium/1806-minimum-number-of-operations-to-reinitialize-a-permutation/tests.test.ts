import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1806,
  slug: "minimum-number-of-operations-to-reinitialize-a-permutation",
  title: "Minimum Number of Operations to Reinitialize a Permutation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
