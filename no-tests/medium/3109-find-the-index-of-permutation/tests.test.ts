import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3109,
  slug: "find-the-index-of-permutation",
  title: "Find the Index of Permutation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-index-of-permutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
