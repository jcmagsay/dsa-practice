import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 559,
  slug: "maximum-depth-of-n-ary-tree",
  title: "Maximum Depth of N-ary Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-depth-of-n-ary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
