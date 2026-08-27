import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2657,
  slug: "find-the-prefix-common-array-of-two-arrays",
  title: "Find the Prefix Common Array of Two Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
