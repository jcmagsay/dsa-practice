import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2212,
  slug: "maximum-points-in-an-archery-competition",
  title: "Maximum Points in an Archery Competition",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-points-in-an-archery-competition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
