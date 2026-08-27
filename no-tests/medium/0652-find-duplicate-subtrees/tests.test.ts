import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 652,
  slug: "find-duplicate-subtrees",
  title: "Find Duplicate Subtrees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-duplicate-subtrees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
