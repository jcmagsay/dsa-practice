import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1120,
  slug: "maximum-average-subtree",
  title: "Maximum Average Subtree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-average-subtree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
