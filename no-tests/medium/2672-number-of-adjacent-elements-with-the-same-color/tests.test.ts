import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2672,
  slug: "number-of-adjacent-elements-with-the-same-color",
  title: "Number of Adjacent Elements With the Same Color",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
