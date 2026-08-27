import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2379,
  slug: "minimum-recolors-to-get-k-consecutive-black-blocks",
  title: "Minimum Recolors to Get K Consecutive Black Blocks",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
