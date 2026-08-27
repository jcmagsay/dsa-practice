import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1320,
  slug: "minimum-distance-to-type-a-word-using-two-fingers",
  title: "Minimum Distance to Type a Word Using Two Fingers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
