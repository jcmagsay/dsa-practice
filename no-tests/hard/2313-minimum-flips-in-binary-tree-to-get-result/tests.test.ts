import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2313,
  slug: "minimum-flips-in-binary-tree-to-get-result",
  title: "Minimum Flips in Binary Tree to Get Result",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
