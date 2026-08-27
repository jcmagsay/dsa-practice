import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1921,
  slug: "eliminate-maximum-number-of-monsters",
  title: "Eliminate Maximum Number of Monsters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/eliminate-maximum-number-of-monsters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
