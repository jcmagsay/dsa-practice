import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2001,
  slug: "number-of-pairs-of-interchangeable-rectangles",
  title: "Number of Pairs of Interchangeable Rectangles",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
