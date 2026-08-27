import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 790,
  slug: "domino-and-tromino-tiling",
  title: "Domino and Tromino Tiling",
  difficulty: "medium",
  url: "https://leetcode.com/problems/domino-and-tromino-tiling/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
