import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 431,
  slug: "encode-n-ary-tree-to-binary-tree",
  title: "Encode N-ary Tree to Binary Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
