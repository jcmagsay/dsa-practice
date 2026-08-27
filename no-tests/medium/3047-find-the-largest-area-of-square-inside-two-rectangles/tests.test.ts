import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3047,
  slug: "find-the-largest-area-of-square-inside-two-rectangles",
  title: "Find the Largest Area of Square Inside Two Rectangles",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
