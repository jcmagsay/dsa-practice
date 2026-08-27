import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2581,
  slug: "count-number-of-possible-root-nodes",
  title: "Count Number of Possible Root Nodes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-number-of-possible-root-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
