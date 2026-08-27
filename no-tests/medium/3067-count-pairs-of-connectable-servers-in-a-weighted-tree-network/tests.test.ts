import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3067,
  slug: "count-pairs-of-connectable-servers-in-a-weighted-tree-network",
  title: "Count Pairs of Connectable Servers in a Weighted Tree Network",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
