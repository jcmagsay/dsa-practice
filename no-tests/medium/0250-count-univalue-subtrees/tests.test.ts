import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 250,
  slug: "count-univalue-subtrees",
  title: "Count Univalue Subtrees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-univalue-subtrees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
