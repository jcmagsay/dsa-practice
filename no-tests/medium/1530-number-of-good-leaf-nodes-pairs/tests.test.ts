import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1530,
  slug: "number-of-good-leaf-nodes-pairs",
  title: "Number of Good Leaf Nodes Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
