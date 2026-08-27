import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 968,
  slug: "binary-tree-cameras",
  title: "Binary Tree Cameras",
  difficulty: "hard",
  url: "https://leetcode.com/problems/binary-tree-cameras/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
