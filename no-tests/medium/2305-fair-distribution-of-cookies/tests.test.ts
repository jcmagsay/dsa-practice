import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2305,
  slug: "fair-distribution-of-cookies",
  title: "Fair Distribution of Cookies",
  difficulty: "medium",
  url: "https://leetcode.com/problems/fair-distribution-of-cookies/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
