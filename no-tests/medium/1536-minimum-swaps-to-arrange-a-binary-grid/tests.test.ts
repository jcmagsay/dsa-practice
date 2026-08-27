import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1536,
  slug: "minimum-swaps-to-arrange-a-binary-grid",
  title: "Minimum Swaps to Arrange a Binary Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
