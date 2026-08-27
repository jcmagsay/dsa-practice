import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 687,
  slug: "longest-univalue-path",
  title: "Longest Univalue Path",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-univalue-path/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
