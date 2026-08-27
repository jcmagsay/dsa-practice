import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 497,
  slug: "random-point-in-non-overlapping-rectangles",
  title: "Random Point in Non-overlapping Rectangles",
  difficulty: "medium",
  url: "https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
