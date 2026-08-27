import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 536,
  slug: "construct-binary-tree-from-string",
  title: "Construct Binary Tree from String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-binary-tree-from-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
