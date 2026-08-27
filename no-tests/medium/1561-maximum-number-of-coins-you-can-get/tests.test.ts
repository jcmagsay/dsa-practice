import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1561,
  slug: "maximum-number-of-coins-you-can-get",
  title: "Maximum Number of Coins You Can Get",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-coins-you-can-get/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
