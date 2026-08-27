import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2410,
  slug: "maximum-matching-of-players-with-trainers",
  title: "Maximum Matching of Players With Trainers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-matching-of-players-with-trainers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
