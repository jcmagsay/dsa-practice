import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1092,
  slug: "shortest-common-supersequence",
  title: "Shortest Common Supersequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-common-supersequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
