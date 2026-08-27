import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2038,
  slug: "remove-colored-pieces-if-both-neighbors-are-the-same-color",
  title: "Remove Colored Pieces if Both Neighbors are the Same Color",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
