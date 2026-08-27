import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2248,
  slug: "intersection-of-multiple-arrays",
  title: "Intersection of Multiple Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/intersection-of-multiple-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
