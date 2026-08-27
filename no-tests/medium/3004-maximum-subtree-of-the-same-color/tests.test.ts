import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3004,
  slug: "maximum-subtree-of-the-same-color",
  title: "Maximum Subtree of the Same Color",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-subtree-of-the-same-color/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
