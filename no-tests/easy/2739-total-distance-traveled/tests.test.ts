import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2739,
  slug: "total-distance-traveled",
  title: "Total Distance Traveled",
  difficulty: "easy",
  url: "https://leetcode.com/problems/total-distance-traveled/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
