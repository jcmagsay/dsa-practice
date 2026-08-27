import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1104,
  slug: "path-in-zigzag-labelled-binary-tree",
  title: "Path In Zigzag Labelled Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
