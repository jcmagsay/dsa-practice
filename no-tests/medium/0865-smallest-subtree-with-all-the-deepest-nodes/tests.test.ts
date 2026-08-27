import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 865,
  slug: "smallest-subtree-with-all-the-deepest-nodes",
  title: "Smallest Subtree with all the Deepest Nodes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
