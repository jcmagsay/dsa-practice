import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1506,
  slug: "find-root-of-n-ary-tree",
  title: "Find Root of N-Ary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-root-of-n-ary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
