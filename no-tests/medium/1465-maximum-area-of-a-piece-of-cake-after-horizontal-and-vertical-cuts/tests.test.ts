import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1465,
  slug: "maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts",
  title: "Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
