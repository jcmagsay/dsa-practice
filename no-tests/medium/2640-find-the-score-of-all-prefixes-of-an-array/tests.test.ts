import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2640,
  slug: "find-the-score-of-all-prefixes-of-an-array",
  title: "Find the Score of All Prefixes of an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
