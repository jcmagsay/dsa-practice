import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2689,
  slug: "extract-kth-character-from-the-rope-tree",
  title: "Extract Kth Character From The Rope Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
