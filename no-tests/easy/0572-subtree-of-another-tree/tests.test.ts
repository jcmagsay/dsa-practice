import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 572,
  slug: "subtree-of-another-tree",
  title: "Subtree of Another Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/subtree-of-another-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
