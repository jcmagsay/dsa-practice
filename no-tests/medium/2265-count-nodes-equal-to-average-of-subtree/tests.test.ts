import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2265,
  slug: "count-nodes-equal-to-average-of-subtree",
  title: "Count Nodes Equal to Average of Subtree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
