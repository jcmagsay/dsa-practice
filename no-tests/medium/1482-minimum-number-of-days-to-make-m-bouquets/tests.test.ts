import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1482,
  slug: "minimum-number-of-days-to-make-m-bouquets",
  title: "Minimum Number of Days to Make m Bouquets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
