import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1782,
  slug: "count-pairs-of-nodes",
  title: "Count Pairs Of Nodes",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-pairs-of-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
