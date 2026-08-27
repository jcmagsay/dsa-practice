import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 750,
  slug: "number-of-corner-rectangles",
  title: "Number Of Corner Rectangles",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-corner-rectangles/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
