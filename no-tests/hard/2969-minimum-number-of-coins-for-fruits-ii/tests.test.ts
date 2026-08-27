import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2969,
  slug: "minimum-number-of-coins-for-fruits-ii",
  title: "Minimum Number of Coins for Fruits II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
