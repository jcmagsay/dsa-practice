import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1886,
  slug: "determine-whether-matrix-can-be-obtained-by-rotation",
  title: "Determine Whether Matrix Can Be Obtained By Rotation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
