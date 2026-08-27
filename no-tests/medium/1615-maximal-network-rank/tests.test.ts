import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1615,
  slug: "maximal-network-rank",
  title: "Maximal Network Rank",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximal-network-rank/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
