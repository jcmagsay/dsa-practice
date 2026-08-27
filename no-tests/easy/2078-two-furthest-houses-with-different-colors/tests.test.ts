import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2078,
  slug: "two-furthest-houses-with-different-colors",
  title: "Two Furthest Houses With Different Colors",
  difficulty: "easy",
  url: "https://leetcode.com/problems/two-furthest-houses-with-different-colors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
