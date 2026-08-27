import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 606,
  slug: "construct-string-from-binary-tree",
  title: "Construct String from Binary Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/construct-string-from-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
