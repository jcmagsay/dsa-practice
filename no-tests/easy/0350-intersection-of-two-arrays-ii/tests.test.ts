import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 350,
  slug: "intersection-of-two-arrays-ii",
  title: "Intersection of Two Arrays II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/intersection-of-two-arrays-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
