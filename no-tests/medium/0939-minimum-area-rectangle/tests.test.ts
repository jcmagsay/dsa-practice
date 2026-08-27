import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 939,
  slug: "minimum-area-rectangle",
  title: "Minimum Area Rectangle",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-area-rectangle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
