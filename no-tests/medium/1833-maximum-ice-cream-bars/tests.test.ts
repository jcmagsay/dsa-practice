import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1833,
  slug: "maximum-ice-cream-bars",
  title: "Maximum Ice Cream Bars",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-ice-cream-bars/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
