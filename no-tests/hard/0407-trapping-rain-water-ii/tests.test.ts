import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 407,
  slug: "trapping-rain-water-ii",
  title: "Trapping Rain Water II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/trapping-rain-water-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
