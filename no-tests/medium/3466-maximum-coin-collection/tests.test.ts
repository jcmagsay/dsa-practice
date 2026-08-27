import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3466,
  slug: "maximum-coin-collection",
  title: "Maximum Coin Collection",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-coin-collection/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
