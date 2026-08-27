import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2717,
  slug: "semi-ordered-permutation",
  title: "Semi-Ordered Permutation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/semi-ordered-permutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
