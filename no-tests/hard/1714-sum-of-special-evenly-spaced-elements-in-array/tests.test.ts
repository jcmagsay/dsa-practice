import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1714,
  slug: "sum-of-special-evenly-spaced-elements-in-array",
  title: "Sum Of Special Evenly-Spaced Elements In Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
