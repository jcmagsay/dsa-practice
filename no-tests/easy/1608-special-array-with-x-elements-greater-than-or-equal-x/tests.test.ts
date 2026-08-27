import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1608,
  slug: "special-array-with-x-elements-greater-than-or-equal-x",
  title: "Special Array With X Elements Greater Than or Equal X",
  difficulty: "easy",
  url: "https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
