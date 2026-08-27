import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2956,
  slug: "find-common-elements-between-two-arrays",
  title: "Find Common Elements Between Two Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-common-elements-between-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
