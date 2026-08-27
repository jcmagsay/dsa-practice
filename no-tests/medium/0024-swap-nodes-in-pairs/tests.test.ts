import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 24,
  slug: "swap-nodes-in-pairs",
  title: "Swap Nodes in Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/swap-nodes-in-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
