import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2091,
  slug: "removing-minimum-and-maximum-from-array",
  title: "Removing Minimum and Maximum From Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/removing-minimum-and-maximum-from-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
