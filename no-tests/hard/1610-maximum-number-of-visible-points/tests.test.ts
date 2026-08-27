import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1610,
  slug: "maximum-number-of-visible-points",
  title: "Maximum Number of Visible Points",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-visible-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
