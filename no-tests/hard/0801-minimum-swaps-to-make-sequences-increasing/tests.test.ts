import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 801,
  slug: "minimum-swaps-to-make-sequences-increasing",
  title: "Minimum Swaps To Make Sequences Increasing",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
