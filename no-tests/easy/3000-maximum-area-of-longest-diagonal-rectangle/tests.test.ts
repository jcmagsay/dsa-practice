import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3000,
  slug: "maximum-area-of-longest-diagonal-rectangle",
  title: "Maximum Area of Longest Diagonal Rectangle",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
