import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2673,
  slug: "make-costs-of-paths-equal-in-a-binary-tree",
  title: "Make Costs of Paths Equal in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
