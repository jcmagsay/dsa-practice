import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2378,
  slug: "choose-edges-to-maximize-score-in-a-tree",
  title: "Choose Edges to Maximize Score in a Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
