import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2202,
  slug: "maximize-the-topmost-element-after-k-moves",
  title: "Maximize the Topmost Element After K Moves",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
