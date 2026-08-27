import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1642,
  slug: "furthest-building-you-can-reach",
  title: "Furthest Building You Can Reach",
  difficulty: "medium",
  url: "https://leetcode.com/problems/furthest-building-you-can-reach/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
