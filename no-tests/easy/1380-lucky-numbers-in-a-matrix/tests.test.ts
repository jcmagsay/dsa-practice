import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1380,
  slug: "lucky-numbers-in-a-matrix",
  title: "Lucky Numbers in a Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/lucky-numbers-in-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
