import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 349,
  slug: "intersection-of-two-arrays",
  title: "Intersection of Two Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/intersection-of-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
