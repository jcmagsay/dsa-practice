import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2952,
  slug: "minimum-number-of-coins-to-be-added",
  title: "Minimum Number of Coins to be Added",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-coins-to-be-added/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
