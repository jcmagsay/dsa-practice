import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3431,
  slug: "minimum-unlocked-indices-to-sort-nums",
  title: "Minimum Unlocked Indices to Sort Nums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
