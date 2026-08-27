import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1213,
  slug: "intersection-of-three-sorted-arrays",
  title: "Intersection of Three Sorted Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/intersection-of-three-sorted-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
