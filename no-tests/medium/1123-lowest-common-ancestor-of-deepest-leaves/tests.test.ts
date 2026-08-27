import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1123,
  slug: "lowest-common-ancestor-of-deepest-leaves",
  title: "Lowest Common Ancestor of Deepest Leaves",
  difficulty: "medium",
  url: "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
