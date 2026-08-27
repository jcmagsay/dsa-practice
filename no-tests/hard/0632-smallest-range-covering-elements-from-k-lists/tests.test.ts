import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 632,
  slug: "smallest-range-covering-elements-from-k-lists",
  title: "Smallest Range Covering Elements from K Lists",
  difficulty: "hard",
  url: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
